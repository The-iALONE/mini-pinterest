import sql from 'mssql';

export const dbconfig = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT),
  database: process.env.DB_NAME,
  options: {
    encrypt: false,
    trustServerCertificate: true,
    connectTimeout: 30000,
    requestTimeout: 30000,
  },
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000,
  },
};

let globalPool = null;

async function getPool() {
  if (globalPool && !globalPool.connected) {
    try {
      await globalPool.close();
    } catch (e) {}
    globalPool = null;
  }

  if (!globalPool) {
    try {
      globalPool = await sql.connect(dbconfig);
      console.log('Global SQL Server connection pool established');
    } catch (err) {
      console.error('Failed to create connection pool:', err);
      throw err;
    }
  }
  return globalPool;
}

export async function checkUserExists(username) {
  try {
    const pool = await getPool();
    const result = await pool.request()
      .input('username', sql.NVarChar, username)
      .query('SELECT id FROM [User] WHERE username = @username');
    return result.recordset.length > 0;
  } catch (err) {
    console.error("Error while checking if user exists: ", err);
    throw err;
  }
}

export async function getUserSettings(userId) {
  const pool = await getPool();
  const result = await pool.request()
    .input("id", sql.Int, userId)
    .query("SELECT fullName, username, avatar FROM [User] WHERE id = @id");
  return result.recordset[0];
}

export async function updateUserSettings(userId, fullName, Username, Avatar) {
  const pool = await getPool();
  await pool.request()
    .input("id", sql.Int, userId)
    .input("fullName", sql.NVarChar, fullName)
    .input("username", sql.NVarChar, Username)
    .input("avatar", sql.NVarChar, Avatar)
    .query("UPDATE [User] SET fullName = @fullName, username = @Username, avatar = @Avatar WHERE id = @id");
}

export async function isPostByThisUser(id) {
  try {
      const pool = await getPool();
      const result = await pool.request()
        .input('id', sql.Int, id)
        .query(`SELECT userId FROM [Post] WHERE id = @id`);
      return result.recordset;
  } catch (err) {
    console.error("Error while checking if post is by user: ", err);
    throw err;
  }
}

export async function createUser(username, hashedPassword, fullName) {
  try {
    const pool = await getPool();
    const result = await pool.request()
      .input('username', sql.NVarChar, username)
      .input('password', sql.NVarChar, hashedPassword)
      .input('fullName', sql.NVarChar, fullName || '')
      .input('avatar', sql.NVarChar, '')
      .input('role', sql.NVarChar, 'user')
      .query(`
        INSERT INTO [User] (username, password, fullName, avatar, role, createdAt)
        VALUES (@username, @password, @fullName, @avatar, @role, GETDATE());
        SELECT SCOPE_IDENTITY() AS id;
      `);
    return result;
  } catch (err) {
    console.error("Error while creating user: ", err);
    throw err;
  }
}

export async function updatePost(caption, id) {
    try {
      const pool = await getPool();
      const result = await pool.request()
        .input('id', sql.Int, id)
        .input('caption', sql.NVarChar, caption)
        .query(`UPDATE [Post] SET caption = @caption WHERE id = @id`);
    if (result.rowsAffected && result.rowsAffected[0] > 0) {
      return true;
    } else {
      throw new Error('No rows updated');
    }
  } catch (err) {
    console.error("Error while updating post: ", err);
    throw err;
  }
}

export async function deletePost(id) {
    try {
      const pool = await getPool();
      const result = await pool.request()
        .input('id', sql.Int, id)
        .query(`UPDATE [Post] SET isDeleted = 1 WHERE id = @id`);
    if (result.rowsAffected && result.rowsAffected[0] > 0) {
      return true;
    } else {
      throw new Error('No rows updated');
    }
  } catch (err) {
    console.error("Error while Deleting post: ", err);
    throw err;
  }
}

export async function getUserCredentials(username) {
  try {
    const pool = await getPool();
    const result = await pool.request()
      .input('username', sql.NVarChar, username)
      .query('SELECT id, username, password FROM [User] WHERE username = @username');
    return result.recordset;
  } catch (err) {
    console.error("Error while validating user", err);
    throw err;
  }
}

export async function getAllPostsWithUser() {
  try {
    const pool = await getPool();
    const result = await pool.request().query(`
      SELECT p.*, u.fullName, u.avatar 
      FROM Post p
      INNER JOIN [User] u ON p.userId = u.id
      WHERE p.isDeleted = 0
      ORDER BY p.createdAt DESC
    `);
    return result.recordset;
  } catch (error) {
    console.error('❌ SQL Server connection error:', error);
    throw error;
  }
}

export async function getAllUsersForAdmin(search = '') {
  const pool = await getPool();
  let query = 'SELECT id, username, fullName, avatar, Role, createdAt, isDeleted FROM [User]';
  const params = [];
  if (search) {
    query += ' WHERE username LIKE @search OR fullName LIKE @search or Role LIKE @search';
    params.push({ name: 'search', type: sql.NVarChar, value: `%${search}%` });
  }
  query += ' ORDER BY createdAt DESC';
  
  const request = pool.request();
  params.forEach(p => request.input(p.name, p.type, p.value));
  const result = await request.query(query);
  return result.recordset;
}

export async function deleteUserById(userId) {
  const pool = await getPool();
  await pool.request()
    .input('id', sql.Int, userId)
    .query('UPDATE [User] SET isDeleted = 1 WHERE id = @id');
}

export async function getAllUsers() {
  try {
    const pool = await getPool();
    const result = await pool.request().query('SELECT * FROM [User]');
    return result.recordset;
  } catch (err) {
    console.log("failed to get all users from database");
    throw err;
  }
}

export async function getAllPostsForAdmin(search = '') {
  const pool = await getPool();
  let query = `
    SELECT p.id, p.imageUrl, p.caption, p.createdAt, p.likesCount, p.downloadsCount,
           u.username, u.fullName, p.isDeleted
    FROM [Post] p
    INNER JOIN [User] u ON p.userId = u.id
  `;
  const params = [];
  if (search) {
    query += ' WHERE p.caption LIKE @search OR u.username LIKE @search';
    params.push({ name: 'search', type: sql.NVarChar, value: `%${search}%` });
  }
  query += ' ORDER BY p.createdAt DESC';
  
  const request = pool.request();
  params.forEach(p => request.input(p.name, p.type, p.value));
  const result = await request.query(query);
  return result.recordset;
}

export async function getUserById(userId) {
  try {
    const pool = await getPool();
    const result = await pool.request()
      .input('id', sql.Int, userId)
      .query('SELECT * FROM [User] WHERE id = @id');
    return result.recordset[0];
  } catch (error) {
    console.error('Error in getUserById:', error);
    throw error;
  }
}

export async function getAllPosts() {
  try {
    const pool = await getPool();
    const result = await pool.request().query('SELECT * FROM [Post]');
    return result.recordset;
  } catch (err) {
    console.log("failed to get all Posts from database");
    throw err;
  }
}

export async function getPostByID(postID) {
  try {
    const pool = await getPool();
    const result = await pool.request()
      .input('id', sql.Int, postID)
      .query(`
        SELECT 
          p.imageUrl, 
          p.caption, 
          p.likesCount, 
          p.downloadsCount, 
          u.username, 
          u.fullName, 
          u.avatar 
        FROM [Post] p
        INNER JOIN [User] u ON p.userId = u.id
        WHERE p.id = @id
      `);
    return result.recordset[0];
  } catch (err) {
    console.log("failed to get Post by id from database");
    throw err;
  }
}

export async function getAllUserPostsByUserID(ID) {
  try {
    const pool = await getPool();
    const result = await pool.request()
      .input('id', sql.Int, ID)
      .query(`
        SELECT 
          p.id,
          p.imageUrl, 
          p.caption, 
          p.likesCount, 
          p.downloadsCount,
          p.isDeleted,
          u.username, 
          u.fullName, 
          u.avatar 
        FROM [Post] p
        INNER JOIN [User] u ON p.userId = u.id
        WHERE p.userId = @id and p.isDeleted = 0
      `);
    return result.recordset;
  } catch (err) {
    console.log("failed to get posts by user id from database");
    throw err;
  }
}

export async function updateUserPassword(userId, hashedPassword) {
  const pool = await getPool();
  await pool.request()
    .input('id', sql.Int, userId)
    .input('password', sql.NVarChar, hashedPassword)
    .query('UPDATE [User] SET password = @password WHERE id = @id');
}

export async function createPost(userId, imageUrl, caption) {
  try {
    const numericUserId = Number(userId);
    if (isNaN(numericUserId) || numericUserId <= 0) {
      throw new Error(`Invalid userId: ${userId} (must be a positive number)`);
    }

    const pool = await getPool();
    const result = await pool.request()
      .input('userId', sql.Int, numericUserId)
      .input('imageUrl', sql.NVarChar, imageUrl)
      .input('caption', sql.NVarChar, caption || '')
      .query(`
        INSERT INTO [Post] (userId, imageUrl, caption, createdAt, likesCount, downloadsCount, isDeleted)
        VALUES (@userId, @imageUrl, @caption, GETDATE(), 0, 0, 0);
        SELECT SCOPE_IDENTITY() AS id;
      `);
    
    const newPostId = result.recordset[0]?.id;
    if (!newPostId) throw new Error('Failed to get new post id');
    return newPostId;
  } catch (err) {
    console.error('Error while creating post:', err);
    throw err;
  }
}

export { getPool as getConnectionPool };
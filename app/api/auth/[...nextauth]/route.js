import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import sql from "mssql";

const dbconfig = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT),
  database: process.env.DB_NAME,
  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
};

async function getUserByUsername(username) {
    try {
        const pool = await sql.connect(dbconfig);
        console.log("DB connected");
        const result = await pool.request()
        .input("Username",sql.NVarChar,username)
        .query('SELECT id, username, fullName, password, Role, avatar FROM [User] WHERE username = @Username');
        pool.close();
        return result.recordset[0];
    }
    catch(err) {
        console.error("DB connection error:", err);
    }
}

export const authOptions = {
    providers: [
        CredentialsProvider({
            name: "credentials",
            credentials: {
                username: {label: "username", type: "text"},
                password: {label: "password", type: "text"}
            },
            async authorize(credentials) {
                if(!credentials?.username || !credentials.password) return null;
                const user = await getUserByUsername(credentials.username);
                if(!user) return null;

                const isValid = await bcrypt.compare(credentials.password, user.password)
                if (!isValid) return null;

                return {
                    id: user.id,
                    username: user.username,
                    fullName: user.fullName,
                    role: user.Role,
                    avatar: user.avatar
                };
            }
        })
    ],
    session: {strategy: "jwt"},
    callbacks: {
        async jwt({token, user}){
            if(user) {
                token.id = user.id;
                token.username = user.username;
                token.fullName = user.fullName;
                token.avatar = user.avatar;
                token.role = user.role;
            }
            return token;
        },
        async session({ session, token}) {
            session.user.id = token.id;
            session.user.username = token.username;
            session.user.fullName = token.fullName;
            session.user.avatar = token.avatar;
            session.user.role = token.role;
            return session;
        }
    },
    pages: {
        signIn: "/login"
    },
    secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export {handler as GET, handler as POST};
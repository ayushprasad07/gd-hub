import { dbConnect } from "@/lib/dbConnect";
import Admin from "@/models/Admin";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";


export const authOptions:NextAuthOptions = {
    providers:[
        CredentialsProvider({
            id:"credentials",
            name:"Credentials",
            credentials:{
                identifier:{type:"text",label:"Email or Username",placeholder:"Email or Username"},
                password:{type:"password",label:"Password",placeholder:"Password"},
                role:{type:"text",label:"Role",placeholder:"Role"}
            },

            async authorize(credentials : any): Promise<any>{

                try {
                    await dbConnect();
    
                    const {identifier,password,role} = credentials;
    
                    const Mode = role === "admin" ? Admin : User;
    
                    const user = await Mode.findOne(
                        {
                            $or:[{email:identifier},
                                {username:identifier}]
                        });
    
                    if(!user){
                        throw new Error(`${role=='Admin' ? 'Admin' : 'User'} not found`);
                    }
    
                    const isMatch = await bcrypt.compare(password,user.password);
    
                    if(!isMatch){
                        throw new Error("Invalid Credentials");
                    }
    
                    return user
                } catch (error) {
                    console.log("Error while logging in",error);
                    throw new Error("Internal Server Error");
                }
            }
        })
    ],
    callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token._id = user._id;
        token.email = user.email;
        token.username = user.username;
        token.role = user.role;
        token.profileImage = user.profileImage;
      }
      return token;
    },

    async session({ session, token }) {
      if (token) {
        session.user = {
          _id: token._id,
          email: token.email,
          username: token.username,
          role: token.role,
          profileImage: token.profileImage,
        };
      }
      return session;
    },
  },

  pages: {
    signIn: "/sign-in",
  },

  session: {
    strategy: "jwt",
  },

  secret: process.env.NEXTAUTH_SECRET!,
};



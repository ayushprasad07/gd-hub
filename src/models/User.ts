import mongoose,{Schema,Document} from "mongoose";

export interface IUser extends Document{
    email: string,
    password: string,
    username: string,
    id: string,
    reviews: string[],
    profileImage: string
};

const userSchema = new Schema<IUser>({
    email: {type: String, required: true},
    password: {type: String, required: true},
    username: {type: String, required: true},
    id: {type: String, required: true},
    reviews: {type: [String], required: true},
    profileImage: {type: String, required: true}
},{timestamps: true});

const User = mongoose.models.User || mongoose.model<IUser>("User", userSchema);
export default User;
import mongoose,{Schema, Document} from "mongoose";

export interface IAdmin extends Document{
    email: string;
    password: string;
    username: string;
    rooms: string[];
    id: string;
    reviews: string[];
    profileImage: string;
}


const adminSchema = new Schema<IAdmin>({
    email: {type: String, required: true},
    password: {type: String, required: true},
    username: {type: String, required: true},
    rooms: {type: [String], required: true},
    id: {type: String, required: true},
    reviews: {type: [String], required: true},
    profileImage: {type: String, required: true}
},{timestamps: true})

const Admin = mongoose.models.Admin || mongoose.model<IAdmin>("Admin", adminSchema)
export default Admin
import mongoose ,{Schema,Document} from "mongoose";

export interface IParticipant{
    userId: mongoose.Schema.Types.ObjectId;
    joinedAt : Date;
    reviewGiven : Boolean;
    rating : Number;
}


export interface IRoom extends Document{
    title : String;
    description : String;
    createdBy : mongoose.Schema.Types.ObjectId;
    participents : IParticipant[];
    liveStramLink : String;
    status : String
}

const participantSchema = new Schema<IParticipant>(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    joinedAt: { type: Date, default: Date.now },
    reviewGiven: { type: Boolean, default: false },
  },
  { _id: false }
);

const roomSchema = new Schema<IRoom>({
    title: {type: String, required: true},
    description: {type: String, required: true},
    createdBy: {type: mongoose.Schema.Types.ObjectId, ref: "Admin", required: true},
    participents: [participantSchema],
    liveStramLink: {type: String, required: true},
    status : {type: String, required: true, enum:['upcoming', 'ongoing', 'completed'], default: 'upcoming'},
},{timestamps: true});

const Room = mongoose.models.Room || mongoose.model<IRoom>("Room", roomSchema);
export default Room


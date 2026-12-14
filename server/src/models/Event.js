import mongoose from 'mongoose';
const eventSchema = new mongoose.Schema({ title:{type:String,required:true,trim:true}, description:{type:String,required:true}, date:{type:Date,required:true}, venue:{type:String,required:true,trim:true}, category:{type:String,required:true,trim:true}, capacity:{type:Number,required:true,min:1}, registrations:[{type:mongoose.Schema.Types.ObjectId,ref:'User'}] },{timestamps:true});
export default mongoose.model('Event',eventSchema);

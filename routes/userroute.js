import express from 'express';
import { create, getall } from '../citycontroller/usercontroller.js';

let ans=express.Router()
ans.get("/",getall)
ans.post("/",create)

export default ans;
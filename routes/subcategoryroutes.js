import express from 'express';
import {subsavecategory,getallsubcategory,getallsubcatebycateId,getbyidsubcategory,deletesubcategory,updatesubcategory} from '../citycontroller/subcategorycontroller.js';

let sub=express.Router()

sub.get("/",getallsubcategory)
sub.get("/getsubcatebycateid/:id",getallsubcatebycateId)
sub.get("/:id",getbyidsubcategory)
sub.put("/:id",updatesubcategory)
sub.delete("/:id",deletesubcategory)
sub.post("/",subsavecategory)

export default sub;
import user from "../citymodule/usermodel.js";
import sha1 from 'sha1';
let create=async(req,res)=>{
    delete req.body.repasword;
    req.body.password = sha1(req.body.password)
    // console.log(req.body);return;
    let result=await user.create(req.body)
    res.send({success:true,result})
}

let getall=async(req,res)=>{

    let result=await user.find()
    res.send({success:true,result})

}

export {getall,create}
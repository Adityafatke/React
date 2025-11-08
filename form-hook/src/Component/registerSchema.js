import * as Z from "zod";

export const schema = z.object({
  
    fistName:Z.string().min(3,"First Name Must be at least 3 characters"),
    lastName:Z.string().min(3,"lastName Must be at least 3 characters"),
    lastName:Z.email(),
    password:Z.string().min(6,"password Must be at least 6 characters"),
    confirmPassword:Z.string().min(6,"password Must be at least 6 characters"), 
}).refine(data=>data.password===data.confirmPassword,{
    message:"passwordndo not match",
    path:["confirmPassword"],
});

const roleMiddleware = (allowedrole)=>{ //allowedRole – Yaarukku access allow pannanumo andha role
    return (req,res,next)=>{
        if(req.user.role !== allowedrole){   //req.user.role – Login panna user-oda role.
            return res.status(403).json({   //- 403 – Forbidden (permission illa).
                 message: "Access denied"
            })
        }
        next()
    }
};

export default roleMiddleware;
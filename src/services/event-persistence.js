function persistEvent(event){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            resolve({
                ...event,
                status : "stored",
            });
        },1000);
    });
};

export default persistEvent;
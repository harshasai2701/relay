function deliverWebhook(endpoint, event){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            resolve({
                ...event,
                deliveryStatus :`delivered to ${endpoint}`
            });
        },1000);
    });
};

export default deliverWebhook;

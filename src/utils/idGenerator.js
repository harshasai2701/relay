function generateId(){
    let count =0;

    return function(){
        count++;
        return `event-${count}`;
    };
};

export default generateId;
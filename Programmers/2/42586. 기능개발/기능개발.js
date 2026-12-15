function solution(progresses, speeds) {
    var answer = [];
    const daysLeft = progresses.map((progress, idx) => 
                                   Math.ceil((100 - progress) / speeds[idx]))
    
    let depolyDay = daysLeft[0]
    let count =     1
    
    for(let i=1; i<daysLeft.length; i++){
        if(daysLeft[i] <= depolyDay){
            count++
        }else{
            answer.push(count)
            depolyDay = daysLeft[i]
            count= 1
        }
    }
    answer.push(count)
    return answer;
}
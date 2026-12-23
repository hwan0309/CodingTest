function solution(answers) {
   const q1 = [1, 2, 3, 4, 5]
    const q2 = [2, 1, 2, 3, 2, 4, 2, 5]
    const q3 = [3,3,1,1,2,2,4,4,5,5]
    
    let count1 = 0
    let count2 = 0
    let count3 = 0
 
    for (let i=0; i<answers.length; i++){
        if(answers[i] === q1[i % q1.length]) count1++
        if(answers[i] === q2[i % q2.length]) count2++
        if(answers[i] === q3[i % q3.length]) count3++
    }
    
    const maxScore = Math.max(count1, count2, count3)
    let answer = []
    
    if(count1 === maxScore) answer.push(1)
    if(count2 === maxScore) answer.push(2)
    if(count3 === maxScore) answer.push(3)
    
    return answer
}
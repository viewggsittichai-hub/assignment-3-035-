let scores = [78, 92, 45, 67, 88, 54, 39, 81, 95, 72];
let total = 0;
let pass = 0;
let fail = 0;

document.write("<h2>คะแนนสอบของนักศึกษาทั้ง 10 คน</h2>");
    for (let i = 0; i < scores.length; i++) {
document.write("คนที่ " + (i + 1) + " : " + scores[i] + " คะแนน<br>");
    }

for (let i = 0; i < scores.length; i++) {
    total += scores[i];

    if (scores[i] >= 50) {
        pass++;
    } else {
        fail++;
    }
}
 
let average = total / scores.length;

document.write("คะแนนรวม = " + total + "<br>");
document.write("คะแนนเฉลี่ย = " + average + "<br>");
document.write("จำนวนคนที่สอบผ่าน = " + pass + "<br>");
document.write("จำนวนคนที่สอบไม่ผ่าน = " + fail);
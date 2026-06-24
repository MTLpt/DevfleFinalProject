const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());


//Calculator API

app.get('/calculator/plus', (req,res) => {
    const { a, b } = req.query;
    let result = Number(a) + Number(b);
    res.json({
        result: result
    })
})
app.get('/calculator/subtract', (req,res) => {
    const { a, b } = req.query;
    let result = Number(a) - Number(b);
    res.json({
        result: result
    })
})
app.get('/calculator/multiply', (req,res) => {
    const { a, b } = req.query;
    let result = Number(a) * Number(b);
    res.json({
        result: result
    })
})
app.get('/calculator/divide', (req,res) => {
    const { a, b } = req.query;
    let result = Number(a) / Number(b);
    res.json({
        result: result
    })
})


//BMI API

app.get('/bmi', (req,res) => {
    const { weight, height } = req.query;
    const height_meter = Number(height) / 100;

    let bmi = Number(weight) / (height_meter ** 2);
    bmi = bmi.toFixed(3);

    if (bmi < 18.5) {
        res.json({
            bmi: bmi,
            category: "Underweight"
        })
    }
    else if (bmi >= 18.5 && bmi < 24.9) {
        res.json({
            bmi: bmi,
            category: "Normal"
        })
    }
    else if (bmi >= 25 && bmi < 29.9) {
        res.json({
            bmi: bmi,
            category: "Overweight"
        })
    }
    else {
        res.json({
            bmi: bmi,
            category: "Obese"
        })
    }

});

/*About Me API*/
app.get('/aboutme', (req, res) => {
    res.json({
        name: "จิรพัฒน์ ศิริวาสนคุณ",
        nickname: "ต๋า",
        age: "16",
        gender: "ชาย",
        occupation: "นักศึกษา",
        school: "โรงเรียนเตรียมวิศวกรรมศาสตร์ ไทย-เยอรมัน ",
        faculty: "วิทยาลัยเทคโนโลยีอุตสาหกรรม",
        university: "มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ",
        bio: "ผมเป็นนักศึกษาในสาขาเตรียมวิศวกรรมไฟฟ้าและอิเล็กทรอนิกส์ ผมชอบการเขียนโปรแกรมมาตั้งแต่ ม.ต้น",
        competition: "เหรียญทองชนะเลิศ การแข่งขันสร้างwebpage ประเภทweb editor งานศิลปหัตถกรรม ครั้งที่71และ72",
        ability: "เขียนโปรแกรมด้วยภาษาC,python,Electron(HTML/CSS/JS)"
    });
});

app.listen(3000);
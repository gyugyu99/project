//form의 아이디 form을 상수명으로 선택함
const form = document.getElementById("form")
//제출 이벤트 발생하면 리스닝하는 이벤트 핸들링

//submit은 새로고침을해주는 이벤트유형
form.addEventListener("submit",function(event){
    //submit의 새로고침기능을 차단
    event.preventDefault()
    //event가 발생한 입력 요소에 접근하여 읽음 
    let userId = event.target.id.value
    let userPw1 = event.target.pw1.value
    let userPw2 = event.target.pw2.value
    let userName = event.target.name.value
    let userPhone = event.target.phone.value
    let userGender = event.target.gender.value
    let userEmail = event.target.email.value
    
    //문자의 갯수가 6개 미만이면 경고창 띄움
    if(userId.length < 6){
        alert("아이디가 너무 짧습니다. 6글자 이상 입력하세요.")
        return 
    }
    //비밀번호와 비밀번호 확인이 같아야함
    if(userPw1 !== userPw2){
        alert("비밀번호가 일치하지 않습니다.")
        return
    }

    console.log("입력값 확인:");
    console.log(userId, userPw1, userPw2, userName, userPhone, userGender, userEmail);
    

    //가입 완료!
    document.body.innerHTML = ""
    alert(`${userId}님 환영합니다`)
    document.write(`<p>${userId}님 환영합니다</p>`)

})



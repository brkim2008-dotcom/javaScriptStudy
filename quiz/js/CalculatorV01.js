//C버튼을 눌렀을때 LCD의 모든 내용을 지우고 0으로 초기화한다.
function clearScreen(){
	document.getElementById("lcd").innerText = "0";
}
function backSpace(){
	//LCD 엘리먼트의 DOM을 얻어온다. 
	var lcdStr = document.getElementById("lcd");
	//LCD에 입력된 텍스트와 길이를 콘솔에서 확인한다. 
	console.log(lcdStr.innerHTML, lcdStr.innerText.length);
	//텍스트의 길이를 number타입으로 변환
	var strLen = parseInt(lcdStr.innerText.length);
	//가장 오른쪽의 문자 하나를 잘라낸다. 
	lcdStr.innerText = lcdStr.innerText.substr(0, strLen-1);
	//LCD창의 모든 텍스트가 지워지면 0으로 대체한다.
	if(lcdStr.innerText==""){
		lcdStr.innerText = '0';
	}
}
//숫자나 연산기호 키보드를 누를때 처리
function inputNum(param){
	var lcd = document.getElementById("lcd");

	/* 만약 최초 입력시 0이 입력된 상태라면 지운후 입력해야한다. 
	그렇지 않으면 01과 같이 입력된다. */
	if(lcd.innerHTML=='0'){
		lcd.innerHTML = '';
	}

	if(param=='='){
		//만약 =을 눌렀다면 입력된 내용을 연산한 결과를 보여줘야한다.
		calculate();
	}
	else{
		//나머지 키보드를 누를때는 단순히 연결만 해주면된다. 
		lcd.innerHTML += param;
		//lcd.innerHTML = lcd.innerHTML + param;
	}
}
function calculate(){
	//LCD의 DOM을 가져와서 eval() 함수로 연산한다. 
	var lcd = document.getElementById("lcd");
	var result = eval(lcd.innerText);
	lcd.innerText = result;
}
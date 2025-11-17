
//C버튼을 눌렀을때 LCD의 모든 내용을 지우고 0으로 초기화한다.
function clearScreen(){
	document.getElementById("lcd").innerText = "0";
	/*임시로 생성한 LCD는 모든 내용을 지워준다. <input>태그이므로 
	value로 접근하여 빈값으로 만들어준다. */
	document.getElementById("tempLcd").value = "";
	document.getElementById("tempOper").value = "";
}
function backSpace(){
	//LCD 엘리먼트의 DOM을 얻어온다. 
	var lcdStr = document.getElementById("lcd");

	//Ver02에서 추가된 hidden 태그를 가져온다. 
	var tempLcd = document.getElementById("tempLcd");
	var tempOper = document.getElementById("tempOper");

	//입력된 내용에서 마지막 문자 가져오기 
	var lastChar = tempLcd.value.substr(-1);
	console.log(lastChar);
	if(lastChar=='+' || lastChar=='-' || lastChar=='*' || lastChar=='/'){
		//마지막 문자가 연산기호라면 임시저장소에 입력해준다. 
		tempOper.value = lastChar;
	}

	/* 만약 마지막에 입력된것이 연산기호라면 return한다. 함수에서
	return이 실행되면 함수가 종료된다. */
	if(tempOper.value != '') return;

	//LCD에 입력된 텍스트와 길이를 콘솔에서 확인한다. 
	//console.log(lcdStr.innerHTML, lcdStr.innerText.length);
	//텍스트의 길이를 number타입으로 변환
	var strLen = parseInt(lcdStr.innerText.length);
	//가장 오른쪽의 문자 하나를 잘라낸다. 
	lcdStr.innerText = lcdStr.innerText.substr(0, strLen-1);

	//Ver02에서 추가된 hidden태그에 대한 처리 
	/* value를 가져온 후 문자열의 처음부터 마지막-1까지를 잘라내서
	다시 입력해준다. */
	tempLcd.value = tempLcd.value.substr(0, tempLcd.value.length-1);
	//연산기호가 입력되는 LCD는 모든 내용을 지워준다. 
	tempOper.value = '';

	//LCD창의 모든 텍스트가 지워지면 0으로 대체한다.
	if(lcdStr.innerText==""){
		lcdStr.innerText = '0';
	}
}
//숫자나 연산기호 키보드를 누를때 처리
function inputNum(param){
	var lcd = document.getElementById("lcd");

	//Ver02에서 추가된 hidden 상자 
	var tempLcd = document.getElementById("tempLcd");
	var tempOper = document.getElementById("tempOper");

	/* 만약 최초 입력시 0이 입력된 상태라면 지운후 입력해야한다. 
	그렇지 않으면 01과 같이 입력된다. */
	if(lcd.innerHTML=='0'){
		lcd.innerHTML = '';
	}

	if(param=='='){
		//만약 =을 눌렀다면 입력된 내용을 연산한 결과를 보여줘야한다.
		calculate();
	}
	else if(param=='+' || param=='-' || param=='*' || param=='/'){
		/* Ver02에서는 연산기호를 누를때 LCD창에는 아무것도 표시되지
		않아야 한다. 따라서 임시저장소에 별도로 추가해야 한다. */

		if(tempOper.value==""){
			/* 연산기호가 처음 입력되었다면 숫자뒤에 연산자를 붙여
			준다. */
			tempLcd.value += param;
		}
		else{
			//연산기호를 두번 이상 입력했다면 기호만 변경한다. 
			tempLcd.value = tempLcd.value.substr(0, 
								tempLcd.value.length-1);
			tempLcd.value += param;
		}
		//연산기호를 임시저장소에 입력한다. 
		tempOper.value = param;
	}
	else{
		//숫자키보드를 누르면 연산기호가 입력된 상태인지 확인한다. 
		if(tempOper.value==""){
			//연산기호가 없는 상태라면 숫자를 연결한다. 			
			lcd.innerHTML += param;
			//lcd.innerHTML = lcd.innerHTML + param;			
		}
		else{
			//연산기호가 있다면 숫자를 다시 입력한다. 
			lcd.innerHTML = param;
		}
		//임시LCD에는 Ver01과 같이 숫자와 기호를 연결해준다.
		tempLcd.value += param;
		//숫자를 눌렀다면 연산자는 지워야한다. 
		tempOper.value = "";
	}
}
function calculate(){
	//LCD의 DOM을 가져와서 eval() 함수로 연산한다. 
	var lcd = document.getElementById("lcd");
	
	//Ver02에서 추가된 hidden상자
	var tempLcd = document.getElementById("tempLcd");
	var tempOper = document.getElementById("tempOper");

	var result = 0;
	//계산전 마지막으로 누른 키보드가 연산기호라면..
	if(tempOper.value != ''){
		//이렇게 처리할수도 있으나 적합치 않으므로...
		// alert("지금은 계산할 수 없습니다.");
		// return;
		//마지막에 입력된 연산기호를 잘라낸다. 
		result = eval(tempLcd.value.substr(0, 
					tempLcd.value.length-1));
	}
	else{
		//임시저장소(input)에 있던 값을 가져와서 계산한다. 
		result = eval(tempLcd.value);
	}
	
	//계산 결과는 기존의 LCD창(div)에 출력한다. 
	lcd.innerText = result;

	//임시저장소에도 LCD와 동일한 처리를 해서 동기화한다. 
	tempLcd.value = result;
	//연산기호는 지운다. 
	tempOper.value = "";
}

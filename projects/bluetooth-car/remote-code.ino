/*
  *Connect x pin to A0 and y pin to A1.
  */
int btn_state[]={0,0,0};
int last_state[]={0,0,0};
int input []={1,1,1};
int h,flag=0;
void setup() {
  Serial.begin(9600);
  pinMode(A0, INPUT);  //x-axis ......Joystick pin is in upper direction
  pinMode(A1, INPUT);  //y-axis
  for(int i=2;i<=5;i++)
  {
    pinMode(i,INPUT_PULLUP);
  }
}

void loop() {
  long x=analogRead(A0); 
  long y=analogRead(A1); 
  int horn=digitalRead(2);
  if(x<=300)      Serial.write('F');
  else if(x>=800) Serial.write('B');
  else if(y>=800) Serial.write('L');
  else if(y<=300) Serial.write('R');
  else            Serial.write('S');

  if(horn==0 && flag==0)       { Serial.write('V'); flag=1;}
  else if(horn==1 && flag==1)  { Serial.write('v'); flag=0;}
  for(int i=0,j=3;i<3,j<6;i++,j++)
  {
    input[i]=digitalRead(j);
    if(input[i]==0 && btn_state[i]==0)
  {
    btn_state[i]=1;
    if(last_state[i]==0)
    {
      switch(i)
      {
        case 0:Serial.write('W');break;
        case 1:Serial.write('U');break;
        case 2:Serial.write('X');break;
      }
      last_state[i]=1;
    }
    else
    {
      switch(i)
      {
        case 0:Serial.write('w');break;
        case 1:Serial.write('u');break;
        case 2:Serial.write('x');break;
      }
      last_state[i]=0;
    }
  }
  else if(input[i]==1)
  {
    btn_state[i]=0;
  }
  }
  delay(100);
}

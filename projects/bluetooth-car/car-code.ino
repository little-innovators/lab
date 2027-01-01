//Bluetooth Control Car
//This Code is Written And Tested 
#define frontLights    2    //Front Led Light
#define backLights     3    //Back Led Light
#define horn           4    //Horn 
#define parking        5    //Parking Led Light
#define Stop          12    //Red Stop Led Light

char command='S';
char prevCommand=' ';
int velocity=255;          //Set speed 0 to 255
int half_velocity=80;
int flag=0;
unsigned long timer0 = 2000;
unsigned long timer1 = 0;

const int e1=11,r1=10,r2=9,l1=8,l2=7,e2=6;
 
void setup() {
Serial.begin(9600);
for(int i=2;i<=12;i++)
{
  pinMode(i,OUTPUT);
}
digitalWrite(backLights,HIGH);
Serial.print("Program Started Bluetooth Controlled Car\n");
}

void loop() 
{
  if(Serial.available()>0)
  {
    timer1 = millis();  
    prevCommand = command;
    command = Serial.read();
    if (command!=prevCommand)
    {
      if(command == '0' ||command == '1'|| command == '2' ||command == '3'||command == '4' ||command == '5'||command == '6' ||command == '7'||command == '8' ||command == '9'||command == 'q') setSpeed();
      else if(command == 'F')          forward();
      else if(command == 'B')     backward();
      else if(command == 'L')     leftTurn();
      else if(command == 'R')     rightTurn();
      else if(command == 'G')     forwardLeft();
      else if(command == 'I')     forwardRight();
      else if(command == 'H')     backwardLeft();
      else if(command == 'J')     backwardRight();
      else if(command == 'S')     stop();
      else if(command == 'W')     {digitalWrite(frontLights,HIGH);Serial.println("Front Light On");}
      else if(command == 'w')     {digitalWrite(frontLights,LOW);Serial.println("Front Light off");}
      else if(command == 'U')     {digitalWrite(backLights,HIGH); Serial.println("Back Light On");}
      else if(command == 'u')     {digitalWrite(backLights,LOW);Serial.println("Back Light Off");}
      else if(command == 'V')     {digitalWrite(horn,HIGH); Serial.println("Horn on");}
      else if(command == 'v')     {digitalWrite(horn,LOW);Serial.println("Horn off");}
      else if(command == 'X')     {digitalWrite(parking,HIGH);Serial.println("Parking Light On");}
      else if(command == 'x')     {digitalWrite(parking,LOW);Serial.println("Parking Light Off");}
      flag=0;
    }
  }
  else
  {
    timer0 = millis();
    if((timer0 - timer1)>1000)  stop();
  }
}

void setSpeed()
{
  if(command == '0')      {velocity=0;Serial.println("Set Speed =0%");}
  else if(command=='1')   {velocity=165;Serial.println("Set Speed =10%");}
  else if(command == '2') {velocity=175;Serial.println("Set Speed =20%");}
  else if(command == '3') {velocity=185;Serial.println("Set Speed =30%");}
  else if(command == '4') {velocity=195;Serial.println("Set Speed =40%");}
  else if(command == '5') {velocity=205;Serial.println("Set Speed =50%");}
  else if(command == '6') {velocity=215;Serial.println("Set Speed =60%");}
  else if(command == '7') {velocity=225;Serial.println("Set Speed =70%");}
  else if(command == '8') {velocity=235;Serial.println("Set Speed =80%");}
  else if(command == '9') {velocity=245;Serial.println("Set Speed =90%");}
  else if(command == 'q') {velocity=255;Serial.println("Set Speed =100%");}
}
void forward()
{
  analogWrite(e1,velocity);    
  analogWrite(e2,velocity);      
  digitalWrite(r1,HIGH);
  digitalWrite(r2,LOW);
  digitalWrite(l1,HIGH);
  digitalWrite(l2,LOW);
  digitalWrite(12,LOW);
  digitalWrite(backLights,LOW); 
  Serial.println("Moving Forward");
}

void backward()
{
  analogWrite(e1,velocity);    
  analogWrite(e2,velocity);    
  digitalWrite(r1,LOW);
  digitalWrite(r2,HIGH);
  digitalWrite(l1,LOW);
  digitalWrite(l2,HIGH);
  digitalWrite(12,LOW);
  digitalWrite(backLights,HIGH);
  Serial.println("Moving Backward");
}

void leftTurn()
{
  analogWrite(e1,velocity);    
  analogWrite(e2,velocity);   
  digitalWrite(r1,HIGH);
  digitalWrite(r2,LOW);
  digitalWrite(l1,LOW);
  digitalWrite(l2,HIGH);
  digitalWrite(12,LOW);
  digitalWrite(backLights,LOW);
  Serial.println("Turning Left");
}

void rightTurn()
{
  analogWrite(e1,velocity);    
  analogWrite(e2,velocity);    
  digitalWrite(r1,LOW);
  digitalWrite(r2,HIGH);
  digitalWrite(l1,HIGH);
  digitalWrite(l2,LOW);
  digitalWrite(12,LOW);
  digitalWrite(backLights,LOW);
  Serial.println("Turning Right");
}

void forwardLeft()
{
  analogWrite(e1,velocity);    
  analogWrite(e2,half_velocity);      
  digitalWrite(r1,HIGH);
  digitalWrite(r2,LOW);
  digitalWrite(l1,HIGH);
  digitalWrite(l2,LOW);
  digitalWrite(12,LOW);
  digitalWrite(backLights,LOW); 
  Serial.println("Forward Left");
}

void forwardRight()
{
  analogWrite(e1,half_velocity);    
  analogWrite(e2,velocity);    
  digitalWrite(r1,HIGH);
  digitalWrite(r2,LOW);
  digitalWrite(l1,HIGH);
  digitalWrite(l2,LOW);
  digitalWrite(12,LOW);
  digitalWrite(backLights,HIGH);
  Serial.println("Forawrd Right");
}

void backwardLeft()
{
  analogWrite(e1,half_velocity);    
  analogWrite(e2,velocity);   
  digitalWrite(r1,LOW);
  digitalWrite(r2,HIGH);
  digitalWrite(l1,LOW);
  digitalWrite(l2,HIGH);
  digitalWrite(12,LOW);
  digitalWrite(backLights,LOW);
  Serial.println("Backward Left");
}

void backwardRight()
{
  analogWrite(e1,velocity);    
  analogWrite(e2,half_velocity);    
  digitalWrite(r1,LOW);
  digitalWrite(r2,HIGH);
  digitalWrite(l1,LOW);
  digitalWrite(l2,HIGH);
  digitalWrite(12,LOW);
  digitalWrite(backLights,LOW);
  Serial.println("Backward Right");
}

void stop()
{
  digitalWrite(r1,LOW);
  digitalWrite(r2,LOW);
  digitalWrite(l1,LOW);
  digitalWrite(l2,LOW);
  digitalWrite(12,HIGH);
  digitalWrite(backLights,LOW);
  if(flag==0)
  {
    Serial.println("Stop");
    flag=1;
  }
  
}
/*   ****************************************************************************************************************************************************************************************
 *                                                                   
 *   This Program is Tested By :Ravi Ranjan(Innovation Engineer)
 *   
 *                                                               SETUP AND INTRUCTIONS
 *   Connect pin 2 of Arduino to Right Side Light.
 *   Connect pin 3 of Arduino to Left Side Light.
 *   Connect pin 4 of Arduino to Back light Light.
 *   Connect pin 5 of Arduino to Front Light.
 *   Cpnnect Sevo Signal Pin to 12 of the arduino Uno.
 *   connect EN1 pin of 298d driver to 11 pin of Arduino.
 *   connect A1 pin of 298d driver to 10 pin of Arduino.
 *   connect A2 pin of 298d driver to 09 pin of Arduino.
 *   connect B1 pin of 298d driver to 08 pin of Arduino.
 *   connect B2 pin of 298d driver to 07 pin of Arduino.
 *   connect EN2 pin of 298d driver to 06 pin of Arduino.
 *   Ulrasonoc Sensor Triger pin to A0 and Echo pin to A1  pin of of Arduino.
 *  
 *  *******************************************************************************************************************************************************************************************

 */

#include <Servo.h>          //Servo motor library. This is standard library
#include <NewPing.h>        //Ultrasonic sensor function library. You must install this library

//our L298N control pins

int Front_light=5;
int Back_light=4;
int Left_side_light=3;
int Right_side_light=2;
int EN1=11;
const int LeftMotorForward = 10;
const int LeftMotorBackward = 9;
const int RightMotorForward = 8;
const int RightMotorBackward = 7;
int EN2=6;
int car_speed=120;
//sensor pins
#define trig_pin A0 //analog input 1
#define echo_pin A1 //analog input 2
#define maximum_distance 200
boolean goesForward = false;
int distance = 100;
NewPing sonar(trig_pin, echo_pin, maximum_distance); //sensor function
Servo servo_motor; //our servo name


void setup(){

  pinMode(RightMotorForward, OUTPUT);
  pinMode(LeftMotorForward, OUTPUT);
  pinMode(LeftMotorBackward, OUTPUT);
  pinMode(RightMotorBackward, OUTPUT);
  pinMode(Front_light, OUTPUT);
  pinMode(Back_light, OUTPUT);
  pinMode(Front_light, OUTPUT);
  pinMode(Left_side_light,OUTPUT);
  pinMode(Right_side_light,OUTPUT);
  pinMode(EN1,OUTPUT);
  pinMode(EN2,OUTPUT);
  analogWrite(EN1,car_speed);
  analogWrite(EN2,car_speed);
  servo_motor.attach(12); //our servo pin
  servo_motor.write(115);
  delay(2000);
  distance = readPing();
  delay(100);
  distance = readPing();
  delay(100);
  distance = readPing();
  delay(100);
  distance = readPing();
  delay(100);
}

void loop(){

  int distanceRight = 0;
  int distanceLeft = 0;
  delay(50);

  if (distance <= 20){//write Distance at which you want car to stop.
    moveStop();
    delay(300);
    moveBackward();
    delay(400);
    moveStop();
    delay(300);
    distanceRight = lookRight();
    delay(300);
    distanceLeft = lookLeft();
    delay(300);

    if (distance >= distanceLeft){
    turnRight();
    moveStop();
    }
    else{
    turnLeft();
    moveStop();
    }
    }
    else{
    moveForward(); 
    }
    distance = readPing();
    }

int lookRight(){  
  servo_motor.write(50);
  delay(500);
  int distance = readPing();
  delay(100);
  servo_motor.write(115);
  return distance;
  }

int lookLeft(){
  servo_motor.write(170);
  delay(500);
  int distance = readPing();
  delay(100);
  servo_motor.write(115);
  return distance;
  delay(100);
  }

int readPing(){
  delay(70);
  int cm = sonar.ping_cm();
  if (cm==0){
  cm=250;
  }
  return cm;
  }

void moveStop(){
  
  digitalWrite(RightMotorForward, LOW);
  digitalWrite(LeftMotorForward, LOW);
  digitalWrite(RightMotorBackward, LOW);
  digitalWrite(LeftMotorBackward, LOW);

  digitalWrite(Front_light,LOW);
  digitalWrite(Back_light,LOW);
  digitalWrite(Left_side_light,LOW);
  digitalWrite(Right_side_light,LOW);
}

  void moveForward(){

  if(!goesForward){

  goesForward=true;
    
  digitalWrite(LeftMotorForward, HIGH);
  digitalWrite(RightMotorForward, HIGH);
  
  digitalWrite(LeftMotorBackward, LOW);
  digitalWrite(RightMotorBackward, LOW); 

  digitalWrite(Front_light,HIGH);
  digitalWrite(Back_light,LOW);
  digitalWrite(Left_side_light,LOW);
  digitalWrite(Right_side_light,LOW);
  }
  }

void moveBackward(){

  goesForward=false;

  digitalWrite(LeftMotorBackward, HIGH);
  digitalWrite(RightMotorBackward, HIGH);
  
  digitalWrite(LeftMotorForward, LOW);
  digitalWrite(RightMotorForward, LOW);

  digitalWrite(Front_light,LOW);
  digitalWrite(Back_light,HIGH);
  digitalWrite(Left_side_light,LOW);
  digitalWrite(Right_side_light,LOW);
  }

void turnRight(){

  digitalWrite(LeftMotorForward, HIGH);
  digitalWrite(RightMotorBackward, HIGH);
  
  digitalWrite(LeftMotorBackward, LOW);
  digitalWrite(RightMotorForward, LOW);
  
  digitalWrite(Front_light,LOW);
  digitalWrite(Back_light,LOW);
  digitalWrite(Left_side_light,LOW);
  digitalWrite(Right_side_light,HIGH);
  
  delay(500);
  
  digitalWrite(LeftMotorForward, HIGH);
  digitalWrite(RightMotorForward, HIGH);
  
  digitalWrite(LeftMotorBackward, LOW);
  digitalWrite(RightMotorBackward, LOW);

  digitalWrite(Front_light,HIGH);
  digitalWrite(Back_light,LOW);
  digitalWrite(Left_side_light,LOW);
  digitalWrite(Right_side_light,LOW);
  }

void turnLeft(){

  digitalWrite(LeftMotorBackward, HIGH);
  digitalWrite(RightMotorForward, HIGH);
  
  digitalWrite(LeftMotorForward, LOW);
  digitalWrite(RightMotorBackward, LOW);

  digitalWrite(Front_light,LOW);
  digitalWrite(Back_light,LOW);
  digitalWrite(Left_side_light,HIGH);
  digitalWrite(Right_side_light,LOW);

  delay(500);
  
  digitalWrite(LeftMotorForward, HIGH);
  digitalWrite(RightMotorForward, HIGH);
  
  digitalWrite(LeftMotorBackward, LOW);
  digitalWrite(RightMotorBackward, LOW);

  digitalWrite(Front_light,HIGH);
  digitalWrite(Back_light,LOW);
  digitalWrite(Left_side_light,LOW);
  digitalWrite(Right_side_light,LOW);
  }

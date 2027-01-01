#include <Servo.h>   //servo library
// Calibrating the load cell
#include "HX711.h"

// HX711 circuit wiring
const int LOADCELL_DOUT_PIN = 2;
const int LOADCELL_SCK_PIN = 3;

HX711 scale;

Servo servo;     
int trigPin = 4;    
int echoPin = 5;   
int servoPin = 9;
int GREEN= 6;
int RED=7;
long duration, dist, average;   
long aver[3];   //array for average


void setup() {       
    Serial.begin(9600);
    scale.begin(LOADCELL_DOUT_PIN, LOADCELL_SCK_PIN);
    servo.attach(servoPin);  
    pinMode(trigPin, OUTPUT);  
    pinMode(echoPin, INPUT);  
    servo.write(0);         //close cap on power on
    delay(100);
    servo.detach(); 
    pinMode(GREEN,OUTPUT);
    pinMode(RED,OUTPUT);
    
} 

void measure() {  
digitalWrite(trigPin, LOW);
delayMicroseconds(5);
digitalWrite(trigPin, HIGH);
delayMicroseconds(15);
digitalWrite(trigPin, LOW);
pinMode(echoPin, INPUT);
duration = pulseIn(echoPin, HIGH);
dist = (duration/2) / 29.1;    //obtain distance
}
void loop() { 
  for (int i=0;i<=2;i++) {   //average distance
    measure();               
    aver[i]=dist;            
    delay(10);              //delay between measurements
  }
 dist=(aver[0]+aver[1]+aver[2])/3;    
 digitalWrite(GREEN,HIGH);
if ( dist<20 ) {
    long reading = scale.get_units(10);
    Serial.print("Result: ");
    Serial.println(reading);
    if(reading> 00000)   /Value After Calibration
    {
        //Change distance as per your need
        servo.attach(servoPin);
        delay(1);
        servo.write(0); 
        digitalWrite(GREEN,LOW); 
        digitalWrite(RED,HIGH);
        delay(3000);       
        servo.write(150);    
        delay(2000);
        digitalWrite(RED,LOW);
        digitalWrite(GREEN,HIGH);
        servo.detach();      
    }

}
Serial.println(dist);
}

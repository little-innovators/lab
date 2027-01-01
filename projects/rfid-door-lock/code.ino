/* Code Tested By Ravi Ranjan
 *  * Typical pin layout used:
 * -----------------------------------------------------------------------------------------
 *             MFRC522      Arduino       Arduino   Arduino    Arduino          Arduino
 *             Reader/PCD   Uno/101       Mega      Nano v3    Leonardo/Micro   Pro Micro
 * Signal      Pin          Pin           Pin       Pin        Pin              Pin
 * -----------------------------------------------------------------------------------------
 * RST/Reset   RST          9             5         D9         RESET/ICSP-5     RST
 * SPI SS      SDA(SS)      10            53        D10        10               10
 * SPI MOSI    MOSI         11 / ICSP-4   51        D11        ICSP-4           16
 * SPI MISO    MISO         12 / ICSP-1   50        D12        ICSP-1           14
 * SPI SCK     SCK          13 / ICSP-3   52        D13        ICSP-3           15
 */
#include <SPI.h>
#include <MFRC522.h>
int LED_access = 2;
int LED_intruder = 3; 
#define SS_PIN 10
#define RST_PIN 9
MFRC522 mfrc522(SS_PIN, RST_PIN);   // Create MFRC522 instance.
#include <Wire.h> 
#include <Servo.h>

Servo myservo;
int pos = 0;    // variable to store the servo position

void setup() {
  myservo.attach(8);  // attaches the servo on pin 9 to the servo object
  Serial.begin(9600);   // Initiate a serial communication
  SPI.begin();      // Initiate  SPI bus
  mfrc522.PCD_Init();   // Initiate MFRC522
  Serial.println("Approximate your card to the reader...");
  Serial.println();
  pinMode(LED_access,OUTPUT);
  pinMode(LED_intruder,OUTPUT);
}

void loop() {
  if ( ! mfrc522.PICC_IsNewCardPresent())
  {
    return;
  }
  if ( ! mfrc522.PICC_ReadCardSerial())
  {
    return;
  }
  Serial.print("UID tag :");
  String content= "";
  byte letter;
  for (byte i = 0; i < mfrc522.uid.size; i++)
  {
     Serial.print(mfrc522.uid.uidByte[i] < 0x10 ? " 0" : " ");
     Serial.print(mfrc522.uid.uidByte[i], HEX);
     content.concat(String(mfrc522.uid.uidByte[i] < 0x10 ? " 0" : " "));
     content.concat(String(mfrc522.uid.uidByte[i], HEX));
  }
  Serial.println();
  Serial.print("Message : ");
  content.toUpperCase();
  if (content.substring(1) == "93 DF 04 17")//Write Hex Code of the RFID card
  {
    Serial.println("Authorized access");
    Serial.println();
    digitalWrite(LED_access,HIGH);
    for (pos = 90; pos >= 0; pos -= 1)
    myservo.write(pos);
    delay(4000);
    digitalWrite(LED_access,LOW);
    for (pos = 0; pos <= 90; pos += 1)
    myservo.write(pos);
    delay(15);
  }
 /* else if (content.substring(1) == "33 13 56 73") 
  {
  Serial.println("Authorized access");
    Serial.println();
    digitalWrite(LED_access,HIGH);
    lcd.clear();
    lcd.setCursor(0,0);
    lcd.print("Authorized access");
    for (pos = 90; pos >= 0; pos -= 1)
    myservo.write(pos);
    delay(2000);
    digitalWrite(LED_access,LOW);
    for (pos = 0; pos <= 90; pos += 1)  
    myservo.write(pos);
    delay(15);
  }*/
 else {
    Serial.println(" Access denied");
    digitalWrite(LED_intruder, HIGH);
    delay(1000); 
    digitalWrite(LED_intruder, LOW); 
    delay(20);                  
     }
}

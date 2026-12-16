# Yournal (Your + Journal)

This is a trading journal that provides traders the possibility to log all their trades into one app and analyze their own flaws and strengths. 
In Yournal you have the possibility to see your winrate, pnl and executions with the chart images you provide and also see on the pnl calendar the days of the week you perform at your best for you to adapt your trading to what you find suits you best.

## Key Features

* **Trade Logging & Chart Storage:** Record trade executions along with annotated chart screenshots stored in the cloud via Amazon S3.
* **Performance Analytics:** Automatically track key metrics such as **Win Rate** and **Profit & Loss (PnL)** to evaluate trading consistency.
* **PnL Calendar:** Visualize daily and weekly performance on an interactive calendar to identify which days of the week you perform best and adapt your strategy accordingly.
* **Secure Authentication:** User registration and login protected with stateless JWT authentication.

---

## Tech Stack

* **Frontend:** Angular, TypeScript, HTML5, CSS3
* **Backend:** Java, Spring Boot, Spring Security (JWT)
* **Database:** PostgreSQL
* **Cloud Storage:** Amazon S3 (for trade chart images)
* **DevOps & Deployment:** Docker, Docker Compose, Nginx

## Local install


**You need to have docker and an ide of your choice**

* **1st step:** clone the repository
* **2nd step:** modify the .env.example file on the root directory and rename it to .env, Then add your S3 bucket info and your database info
* **3rd step:** open docker
* **4th step:** open a terminal on the root directory of the project
* **5th step:** execute this command on the terminal "docker compose up -d --build"
* **6th step:** open your browser and on http://localhost:4200 you have the app ready to function.

## DEMO
 I have deployed the app and created a demo user for people to try the app\
 \
 **Credentials**\
 User: DEMO \
 Password: Demo1234@\
 \
 Url: https://yournal.dev/
 




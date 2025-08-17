# Demo

This demo currently displays a list of products and allows the user to add more.

## Installation

Stack:
- Java v21
- Node v22.18.0
- Postgres v14.19
- Maven v3.9.11

Follow these steps to create the correct table using postgres:
- Create database "mydb"
- Create "product" table with columns id and name

## Starting the application

Refresh all maven projects and then run:

```
mvn clean install
```

Once this completes, you may start your Spring Boot application using this command
```
mvn spring-boot:run
```
or using the run configuration of your preferred IDE. Currently, the service is set to port 8080.

Finally, to run the React code, run
```
npm install
```
to build all projects, and the following to run the application
```
npm start
```

The current port is 3000. Go to http://localhost:8080 to view your application.

Keep in mind if you end up using a different port for Spring Boot application and would like to test everything end to end,
# Demo

This demo currently allows a user to add to a list of products displayed on the screen.

## Installation

Stack:
- Java v21
- Node v22.18.0
- Postgres v14.19
- Maven v3.9.11

Follow these steps to create the correct table using postgres:
- Create database "mydb"
- Create "product" table with columns id and name using a command like this:
```postgresql
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);
```

("SERIAL" will allow for automatic unique id creation)

After creating the table, change``spring.datasource.username`` and ``spring.datasource.password`` (if present) in 
application.properties to your own username/password you created when setting up postgres.


## Starting the application

Refresh all maven projects and then run:

```
mvn clean install
```

Once this completes, you may start your Spring Boot application using this command:
```
mvn spring-boot:run
```
or using the run configuration of your preferred IDE. Currently, the service is set to port 8080.

Finally, to run the React code, run:
```
npm install
```
to build all projects, and the following to run the application:
```
npm start
```

The current port is 3000. Go to http://localhost:3000 to view your application.

Keep in mind if you end up using a different port for the Spring Boot application and would like to test everything end to end,
change ``"proxy": "http://localhost:<port_number>"`` in package.json.
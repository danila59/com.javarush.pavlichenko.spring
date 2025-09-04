FROM tomcat:9.0.85

COPY target/com.javarush.pavlichenko.spring-1.0-SNAPSHOT.war /usr/local/tomcat/webapps/


create database fooddelivery;
use fooddelivery;

create table users
(
    id       int auto_increment primary key,
    username varchar(50),
    email    varchar(100),
    password varchar(50)
);

create table admins
(
    id          int auto_increment primary key,
    username    varchar(50),
    password    varchar(50),
    hotel_name  varchar(100)
);

create table food_items
(
    id              int auto_increment primary key,
    food_name       varchar(100),
    category        varchar(50),
    price           int,
    delivery_time   int,
    restaurant_name varchar(100)
);

create table orders
(
    id            int auto_increment primary key,
    customer_name varchar(100),
    phone         varchar(20),
    address       varchar(200),
    food_name     varchar(100),
    hotel_name    varchar(100),
    username      varchar(50),
    order_status  varchar(50)
);

insert into admins(username,password,hotel_name) values
('burgerking','admin123','Burger King'),
('dominos','admin123','Dominos'),
('kfc','admin123','KFC');

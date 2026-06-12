#!/bin/bash
cd /home/ec2-user/app
nohup node app.js > /tmp/app.log 2>&1 &
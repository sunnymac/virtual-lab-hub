clear; clc; close all;
fis = mamfis('Name','AirConditioner');
fis = addInput(fis,[-5 5],'Name','Error');
fis = addInput(fis,[-2 2],'Name','Rate');
fis = addOutput(fis,[-1 1],'Name','Dial');
vars = {'Error','Rate','Dial'};
names = {'Cold','Comfortable','Hot';
         'Falling','Stable','Rising';
         'Cool','Neutral','Heat'};
limits = [5 2 1];
for v = 1:3
    a = limits(v);
    fis = addMF(fis,vars{v},'trimf', ...
        [-a -a 0],'Name',names{v,1});
    fis = addMF(fis,vars{v},'trimf', ...
        [-a 0 a],'Name',names{v,2});
    fis = addMF(fis,vars{v},'trimf', ...
        [0 a a],'Name',names{v,3});
end
M = [3 3 2; 3 2 1; 2 1 1];
rules = [];
for i = 1:3
    for j = 1:3
        rules = [rules; i j M(i,j) 1 1];
    end
end
fis = addRule(fis,rules);
X = [-5 0; 0 0; 5 0; 2.5 -1];
opt = evalfisOptions('NumSamplePoints',1001);
y = evalfis(fis,X,opt);
disp([X y]);
figure; plotmf(fis,'input',1); grid on;
figure; gensurf(fis);
writeFIS(fis,'AirConditioner.fis');

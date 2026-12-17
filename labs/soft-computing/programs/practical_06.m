clear; clc; close all;
fis = mamfis('Name','GregCruise');
fis = addInput(fis,[0 255],'Name','SpeedDiff');
fis = addInput(fis,[0 255],'Name','Accel');
fis = addOutput(fis,[0 255],'Name','Throttle');
names = {'NL','NM','NS','ZE','PS','PM','PL'};
vars = {'SpeedDiff','Accel','Throttle'};
centers = 31:32:223;
for v = 1:3
    for k = 1:7
        c = centers(k);
        if k == 1
            typ = 'trapmf'; prm = [0 0 31 63];
        elseif k == 7
            typ = 'trapmf'; prm = [191 223 255 255];
        else
            typ = 'trimf'; prm = [c-32 c c+32];
        end
        fis = addMF(fis,vars{v},typ,prm, ...
            'Name',names{k});
    end
end
rules = [1 4 7 1 1; 4 1 7 1 1; 2 4 6 1 1;
         3 5 5 1 1; 5 3 3 1 1; 7 4 1 1 1;
         4 3 5 1 1; 4 2 6 1 1];
fis = addRule(fis,rules);
opt = evalfisOptions('NumSamplePoints',256);
y = evalfis(fis,[100 70],opt);
fprintf('Throttle = %.2f\n',y);
figure; plotmf(fis,'input',1); grid on;
figure; plotmf(fis,'output',1); grid on;
writeFIS(fis,'GregCruise.fis');

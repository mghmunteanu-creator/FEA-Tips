%*** kg_EB ***
clear
syms  x L u1 v1 w1 fx1 fy1 fz1 u2 v2 w2 fx2 fy2 fz2 ea git eiy eiz My1 My2 Mz1 Mz2 Ty1 Ty2 Tz1 Tz2 real
xi=x/L;
%     u1        v1            w1    fx1      fy1        fz1  u2        v2           w2    fx2     fy2        fz2
Ax=[ 0         0             0     1-xi        0         0   0          0           0     xi       0           0];
Ay=[ 0         0   (-6*xi^2+6*xi)/L  0    3*xi^2-4*xi+1     0   0          0  (6*xi^2-6*xi)/L  0 3*xi^2-2*xi         0];
Az=[ 0 (6*xi^2-6*xi)/L         0     0          0 3*xi^2-4*xi+1 0 (-6*xi^2+6*xi)/L       0     0       0   3*xi^2-2*xi]; 
%     u1        v1            w1    fx1      fy1        fz1  u2        v2           w2    fx2     fy2        fz2
Cx=[ 0         0             0    -1/L        0         0   0          0           0    1/L      0           0];
Cy=[ 0         0    (-12*xi+6)/L^2  0   (6*xi-4)/L        0   0          0    (12*xi-6)/L^2 0 (6*xi-2)/L         0];
Cz=[ 0 (12*xi-6)/L^2          0     0          0  (6*xi-4)/L  0 (-12*xi+6)/L^2         0    0        0  (6*xi-2)/L];

% Bending moment about the local y axis
kg=int((My1*(1-xi)+My2*(xi))*(Cx'*Az-Ax'*Cz),x,0,L);   
kg=(kg+kg')/2;
kg_y=simplify(kg)

% Bending moment about the local z axis
kg=int((Mz1*(1-xi)+Mz2*(xi))*(Cy'*Ax-Ay'*Cx),x,0,L);
kg=(kg+kg')/2;
kg_z=simplify(kg)


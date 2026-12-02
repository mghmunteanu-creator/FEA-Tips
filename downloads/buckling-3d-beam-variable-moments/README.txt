FEA Tips — Addendum 34.2a
Geometric stiffness with linearly varying bending moments

geomK_ex.m
Place this routine with the Euler–Bernoulli MATLAB programs from Section 34.2.
In main.m, replace the call geomK with geomK_ex. Keep the other routines and
input data unchanged. The routine uses the static element end forces already
stored in efforts. It retains the existing eigenvalue and mode-display code.
Press a key to advance through the mode plots, as in geomK.m.

The coefficient matrices kelg_y1, kelg_y2, kelg_z1 and kelg_z2 are independent
of the end moments. The shear-force coefficient matrices are named kelg_Tz
and kelg_Ty to distinguish them from the bending-moment coefficient matrices.

kg_EB.m (displayed on the addendum page; not included in this archive)
Copy the complete program with the Copy button and save it as kg_EB.m.
Run separately to obtain the symbolic bending-moment contributions.
Requires Symbolic Math Toolbox. Ax, Ay, Az interpolate the rotations;
Cx, Cy, Cz are their derivatives with respect to the local coordinate x.
xi=x/L is the dimensionless coordinate.

Compatibility
Numerical and symbolic verification was performed in MATLAB R2026a.
The routines use syntax intended to remain compatible with MATLAB R2014b,
but R2014b was not executed for this verification.

No change to the eigenvalue-selection algorithm is introduced.

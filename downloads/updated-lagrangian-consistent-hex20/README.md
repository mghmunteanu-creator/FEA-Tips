# Section 27.3 — Consistent Updated Lagrangian HEX20 formulation

Extract all files to one folder, select that folder in MATLAB, and run `main.m`.

`main.m` controls load steps and Newton iterations; `gen.m` defines the mesh, material, constraints and loads; `stiff_cons20.m` evaluates the element forces and tangent stiffness. `plot_disp.m` and `plot_stress.m` display results; `grafic3d0.m` and `sides.m` support graphical output. `shape20.m` evaluates the HEX20 interpolation functions and derivatives.

MATLAB R2024 or later is the project target. No additional version-compatibility test was performed for this documentation-only update.

`turbo` is available in MATLAB R2020b and later. For earlier MATLAB releases, replace `turbo` with `jet`. This affects visualization only and does not change the numerical results.

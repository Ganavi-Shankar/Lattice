---
title: Product Overview
inclusion: always
---

# Lattice Bounds Visualizer

## Purpose
An interactive web application for VTU 4th semester BCS405 (Discrete Mathematical Structures) students.
It helps students visually understand and calculate Upper Bounds, Lower Bounds, LUB (Join), GLB (Meet),
and check whether a Poset is a Lattice — with auto-generated Hasse Diagrams.

## Target Users
- VTU 4th semester CSE/ISE students studying BCS405
- Students who want to verify textbook answers visually
- Anyone learning Discrete Mathematics / Lattice Theory

## Key Features
1. Divisibility Poset Mode — enter a number, get Dₙ with Hasse diagram
2. Power Set Mode — enter a set like {a,b,c}, get P(S) with ⊆ relation
3. Custom Poset Mode — manually enter elements and order relation pairs
4. Subset selector — pick any subset A to compute bounds
5. Color-coded Hasse Diagram — red = upper bounds, green = lower bounds, gold = LUB, purple = GLB
6. Lattice Checker — verifies every pair has unique LUB and GLB
7. Step-by-step solution explanation panel

## Business Objective
Help students understand Module 3 (Relations & Functions) concepts interactively
rather than just memorizing formulas. Every UI action must map to a mathematical operation.

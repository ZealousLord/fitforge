import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { FitnessProvider } from "./context/FitnessContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "FitForge — Personalized Workout & Meal Plans",
  description: "Generate custom workout routines and meal plans based on your body stats, fitness goals, and dietary preferences. Free fitness plan generator with PDF export.",
  keywords: "fitness planner, workout generator, meal plan, calorie calculator, BMI calculator, macro calculator",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <FitnessProvider>
          {children}
        </FitnessProvider>
      </body>
    </html>
  );
}

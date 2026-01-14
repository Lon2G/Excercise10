# Lunar Calendar Converter - Exercise 10

## Description

This Angular application converts Solar (Gregorian) calendar dates to Vietnamese Lunar calendar dates. Users can select a day, month, and year from dropdown lists, then click the "Chuyển đổi" button to see the corresponding lunar date with detailed information.

## Features

- **Date Selection**: Three dropdown lists for selecting day, month, and year
- **Data Binding**: Uses Angular's binding mechanism to populate dropdowns
- **Lunar Conversion**: Accurate Solar-to-Lunar calendar conversion algorithm
- **Detailed Results**: Displays:
  - Day of the week (in Vietnamese)
  - Lunar date (day/month/year)
  - Zodiac year (Can Chi)
  - Month name in Vietnamese
  - Day name in Vietnamese
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Beautiful gradient design with smooth animations

## Project Structure

```
ex10/
├── src/
│   └── app/
│       ├── app.ts              # Main component with data binding logic
│       ├── app.html            # Template with dropdowns and result display
│       ├── app.css             # Styling for the component
│       └── lunar-year.ts       # LunarYear class with conversion algorithm
```

## Implementation Details

### 1. LunarYear Class (`lunar-year.ts`)

Contains the lunar calendar conversion algorithm with the following key methods:

- **Constructor**: Takes `day`, `month`, and `year` parameters
- **findLunarYearDetail()**: Returns lunar date information including:
  - Lunar day, month, and year
  - Zodiac year (Can Chi system)
  - Day of the week

### 2. App Component (`app.ts`)

- **Data Arrays**: Uses binding mechanism to populate dropdowns:
  - `days[]`: Array of days 1-31
  - `months[]`: Array of months 1-12
  - `years[]`: Array of years 1900-2100
- **Two-way Binding**: Uses `[(ngModel)]` for selected values
- **Conversion Method**: `convertToLunar()` creates LunarYear instance and gets results
- **Validation**: `isValidDate()` ensures selected date is valid

### 3. Template (`app.html`)

- **Dropdown Lists**: Uses `*ngFor` directive for data binding:
  ```html
  <select [(ngModel)]="selectedDay">
    <option *ngFor="let day of days" [value]="day">{{day}}</option>
  </select>
  ```
- **Event Binding**: Button click triggers `convertToLunar()`
- **Conditional Display**: Uses `*ngIf` to show results only after conversion

### 4. Styling (`app.css`)

- Modern gradient background
- Card-based layout
- Responsive design for mobile devices
- Smooth hover effects and animations

## Algorithm

The lunar calendar conversion uses the Vietnamese lunar calendar algorithm based on:

- Julian Day Number calculations
- New moon calculations
- Sun longitude calculations
- Leap month detection
- Can Chi (Celestial Stems and Earthly Branches) system

## How to Run

1. Make sure Angular CLI is installed
2. Navigate to the project directory
3. Run `ng serve`
4. Open browser at `http://localhost:4200/`

## Usage Example

1. Select a date from the dropdowns (e.g., Day: 7, Month: 4, Year: 1986)
2. Click the "Chuyển đổi" button
3. View the lunar calendar information displayed below

## Technologies Used

- Angular 19+ (Standalone Components)
- TypeScript
- HTML5
- CSS3
- FormsModule for two-way data binding

## Author

Student ID: K234111398
Name: Huynh Quoc Long

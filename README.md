# Aadhaar Seva 2.0

## 📌 Project Overview
Aadhaar Seva 2.0 is a comprehensive full-stack web platform integrated with an extensive data analysis pipeline. The project serves a dual purpose: providing a seamless, interactive web interface for user operations, while simultaneously processing and analyzing underlying demographic and biometric datasets to extract actionable insights.

## ✨ Key Features
* **Interactive Frontend:** A responsive user interface built for efficient navigation and data interaction.
* **Robust Backend:** Secure and scalable server-side architecture handling data requests and routing.
* **Data Pipeline:** Automated cleaning and preprocessing of large-scale enrolment datasets.
* **Insightful Analytics:** In-depth exploratory data analysis (EDA) on demographic distributions and biometric patterns.

## 🛠️ Technologies Used

### Web Application (Full-Stack)
* **Frontend:** HTML, CSS, JavaScript
* **Backend Framework:** Python (Flask)
* **Database:** SQLite

### Data Analysis & Machine Learning
* **Environment:** Jupyter Notebook
* **Data Processing:** Pandas, NumPy
* **Visualization:** Matplotlib, Seaborn

## 📂 Repository Structure

### 1. Web Application Files
* `app.py`: Main Flask application handling routing and backend logic.
* `/templates`: Contains the HTML files for the frontend interface.
* `/static`: Contains CSS styling and JavaScript files.
* `database.db`: SQLite database file storing application data.

### 2. Data Analysis Notebooks
* **`enrolment_cleaning.ipynb`**: Focuses on cleaning and preprocessing the datasets, including merging multiple CSV files and standardizing regional data.
* **`demographic_analysis.ipynb`**: Contains exploratory data analysis (EDA) focused on the demographic attributes within the dataset.
* **`biometric_analysis.ipynb`**: Analyzes the biometric data components of the enrolment process.
* **`final_insights.ipynb`**: Summarizes the key findings, visualizations, and overall conclusions drawn from the preceding analyses.

## 🚀 How to Run the Project

### Running the Web App
1. Clone this repository.
2. Install the required dependencies: `pip install flask` (and any other requirements).
3. Run the Flask application: `python app.py`
4. Open a web browser and navigate to `http://127.0.0.1:5000/`.

### Viewing the Data Analysis
1. Ensure Jupyter Notebook and the required data science libraries are installed.
2. Navigate to the notebooks directory.
3. Launch Jupyter: `jupyter notebook`
4. Open the notebooks in sequence to view the data pipeline and insights.
5. 

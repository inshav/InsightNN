#### **InsightNN – AI-Powered Business Intelligence Platform**



InsightNN is a web-based Business Intelligence application designed to transform business data into meaningful insights. It allows users to upload business datasets, analyse important performance metrics, and explore results through an interactive dashboard.



The application uses a React-based frontend and a Python FastAPI backend to process uploaded data and calculate business analytics.



**Key Features**



* **Interactive Dashboard:** Displays important business performance indicators, including revenue, orders, customers, and average order value.
* **Data Upload:** Allows users to upload business documents and datasets for analysis.
* **Sales Analytics:** Provides insights into sales performance, monthly revenue trends, payment methods, delivery types, and top-performing routes.
* **Customer Analytics:** Provides a dedicated section for exploring customer-related business data.
* **AI Analysis:** Includes a dedicated section for business analysis and insights.
* **Reports:** Provides a section for accessing business reports.
* **Interactive Visualisations:** Uses charts and visual elements to make business data easier to understand.



**Technology Stack**



Frontend

* React
* Vite
* JavaScript
* Tailwind CSS
* CSS
* D3.js
* Lucide React



Backend

* Python
* FastAPI
* Pandas
* PyPDF



**Development Tools**



* Git and GitHub
* VS Code
* Node.js and npm
* Python Virtual Environment



**Project Structure**



InsightNN/

|

|--- backend/

|     '--- app/

|            |------ main.py

|            |------ routes/

|                     |--- upload.py

|            |------ services/

|                     |--- analytics.py

|                     |--- multi\_dataset\_analytics.py

|

|--- frontend/

|     '--- public/

|     |      |--- InsightNN Logo.png

|     |

|     |

|     '--- src/

|           |------ App.css

|           |------ App.jsx

|           |------ index.css

|           |------ main.jsx

|           |------ components/

|                    |--- ChartCard.jsx

|                    |--- Header.jsx

|                    |--- KPICard.jsx

|                    |--- SideBar.jsx

|           |------data/

|                   |--- sampleData.js

|           |------ pages/

|                    |--- AI\_Analysis.jsx

|                    |--- CustomerAnalytics.jsx

|                    |--- Dashboard.jsx

|                    |--- Reports.jsx

|                    |--- SalesAnalytics.jsx

|                    |--- Upload.jsx

|           |------ services/

|                    |--- api.js

|

|--- .gitignore

|

|--- requirements.txt

|

|--- package.json

|

|--- package-lock.json





###### **How InsightNN Works**



The application follows a frontend-backend architecture.



1\. Data Upload: The user uploads a business dataset through the Data Upload section of the application.



2\. Backend Processing: The FastAPI backend receives the uploaded file. Python and Pandas are used to read and process the data. The backend analytics services calculate relevant business metrics.



3\. Analytics Generation: The processed data is used to generate business metrics such as:



* Total revenue
* Total orders
* Total customers
* Average order value
* Monthly revenue
* Revenue by delivery type
* Revenue by payment mode
* Top-performing routes



4\. Frontend Integration: The backend returns the calculated analytics to the React frontend. The frontend uses this information to display the relevant metrics and visualisations.



5\. Business Insights: Users can navigate between the dashboard and analytics sections to explore business performance and understand their data more effectively.





###### **Installation and Setup**



Follow these steps to run InsightNN locally.



Prerequisites

Make sure you have installed:



* Python
* Node.js and npm
* Git



1. Clone the Repository



git clone https://github.com/inshav/InsightNN.git

cd InsightNN



2\. Set Up the Backend



Open a terminal and navigate to the backend directory:

cd backend



Create a Python virtual environment:

python -m venv venv



Activate the virtual environment.



Windows – Git Bash:

source ./venv/Scripts/activate.ps1



Install the Python dependencies:

pip install -r requirements.txt



Start the FastAPI server:

python uvicorn app.main:app --reload



The backend should now be running at:

http://127.0.0.1:8000



FastAPI documentation is available at:

http://127.0.0.1:8000/docs



3\. Set Up the Frontend



Open another terminal and navigate to the frontend directory:

cd frontend



Install the required packages:

npm install



Start the frontend development server:

npm run dev



Open the local URL displayed in the terminal, usually:

http://localhost:5173





**Running the Application**



To use InsightNN:



1. Start the backend server.
2. Start the frontend development server in a separate terminal.
3. Open the application in your browser.
4. Navigate to the Data Upload section.
5. Upload your business dataset.
6. Explore the dashboard and analytics sections.



Important: Keep both the frontend and backend servers running while using the application.





**Future Scope**



Potential future enhancements include:



* More advanced AI-powered business recommendations.
* Predictive sales analytics and forecasting.
* Support for additional dataset formats.
* Advanced reporting and export functionality.
* More interactive data visualisations.


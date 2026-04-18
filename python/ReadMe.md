To run the API follow the instructions below:

Make sure that python is installed on your system

Open the python project in VScode and activate the python environment using:
python -m venv venv
venv\Scripts\activate

install the libraries from the requirements.txt file using the command:
pip install -r requirements.txt

Run the file Analyzer_endpoint, when running it will output:
INFO:     Started server process [16920]
INFO:     Waiting for application startup.
INFO:     Application startup complete.
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)


The main endpoint which will accept the video path and the name of the person for whom calibration is being done is:
(post) /analyze

You can see the documentation of the endpoints using:
http://localhost:8000/docs

The mandatory fields required are:"video_path": "string" & "user_name": "string"
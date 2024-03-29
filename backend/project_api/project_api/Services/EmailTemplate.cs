namespace project_api.Services
{
    public class EmailTemplate
    {
        public static string GenerateEmailBody(string message)
        {

            string body = $@"
            <!DOCTYPE html>
            <html lang=""en"">
              <head>
                <meta charset=""UTF-8"" />
                <meta name=""viewport"" content=""width=device-width, initial-scale=1.0"" />
                <style>
                  body {{
                    font-family: Arial, sans-serif;
                    margin: 0;
                    padding: 0;
                    background-color: lightblue;
                  }}

                  .container {{
                    max-width: 600px;
                    margin: 20px auto;
                    padding: 20px;
                background-color: lightblue;
                    border-radius: 8px;
                    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
                  }}

                  h1 {{
                    color: #333;
                    text-align: center;
                  }}

                  p {{
                    color: #666;
                    text-align: center;
                  }}

                  .footer {{
                    margin-top: 20px;
                    text-align: center;
                    color: #999;
                    font-size: 12px;
                  }}
                </style>
              </head>
              <body>
                <div class=""container"">
                  <h1>Six Pulse corporation</h1>
                  <p>{message}</p>
                </div>
                <div class=""footer"">
                  <p>&copy; 2024 SixPulse. All rights reserved.</p>
                </div>
              </body>
            </html>";

            return body;
        }
    }
}

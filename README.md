# Reflection Questions

# 1. Why is it important to whitelist IP addresses in a real-world production environment? What are the risks of allowing connections from anywhere (0.0.0.0/0)?

Its important to whitelist IP addresses because unfamiliar or foreign IP adresses could put sensitive information at risk. So your home IP address could be considered safe versus the IP address of a Starbucks coffee shop.

# 2. What is the purpose of the dotenv package? What other methods could you use to manage environment variables in a production environment (e.g., in a cloud hosting service)?

The purpose of a dotenv package is to separate the sensitive data from the nonsensitve information. The .env file holds the sensitive information and gets added to the .gitignore file which stays local and doesn't get pushed up.

# If your application failed to connect, what are the first few steps you would take to debug the issue?

I would check the error message in the browser and Thunderclient. I would also check my code for typos and stray colons etc.




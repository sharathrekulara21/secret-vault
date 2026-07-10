What is the purpose of the server?
The server has five major responsibilities:
Authenticate users.
Authorize requests ("Can this user access this vault?").
Store encrypted data.
Validate requests.
Synchronize data between devices.

What is the purpose of the browser?
derive encryption keys
encrypt vault data
decrypt vault data
display plaintext to the user
securely communicate with the server

Why shouldn't the server decrypt vault entries?
If the server decrypts the vault entries, Then anyone who has access to the server will know what the user stored. 

What information must the server know?
Server must only know some information about the user like his id, how many vaults he have, and their metadata but not any info on what he stored.

What information must never be visible to the server?
Any info that user saved in the website should never be visible to server.
# Use ReachSocial with n8n

Create a competitor report, compare campaign posts, or turn video captions into a draft with [our n8n workflows](https://github.com/INSTAGET-INC/n8n-nodes-reachsocial#workflows).

## Create your first CSV

1. [Create a ReachSocial key](https://reachsocial.dev/app). Verified new accounts include 100 free successful calls once.
2. [Download the Instagram tracker](https://raw.githubusercontent.com/INSTAGET-INC/n8n-nodes-reachsocial/main/workflows/instagram-competitor-tracker.json) and import the file into n8n.
3. Enter your handles in **Edit inputs**. In **Get public profiles**, create a Header Auth credential named `Authorization` with value `Bearer YOUR_KEY`.
4. Run the workflow and download the sorted CSV. The template permits free calls only.

## Build your own automation

The [ReachSocial community node](https://github.com/INSTAGET-INC/n8n-nodes-reachsocial) supports 20 data operations and includes balance and recovery actions. Select your API credential, choose a resource and action, then map a public URL or search term. Keep paid credits disabled until you have set a budget and saved individual request keys.

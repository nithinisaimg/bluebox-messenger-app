# BlueBox Messenger

BlueBox 

Project Overview

Create a modern, premium, offline-first Bluetooth messaging application named BlueBox.

This is only the frontend/UI. Do not implement backend logic, Bluetooth APIs, databases, or networking. Every interactive feature should use realistic mock data and placeholder functionality.

The application should look like a production-ready messaging app similar to WhatsApp, Telegram, or Discord, but designed specifically for offline Bluetooth communication.

Design Theme

Use a minimal monochrome aesthetic.

Theme:

Black

White

Multiple shades of Grey

No colourful elements except subtle status indicators.

Design Style:

Modern

Clean

Premium

Minimalistic

Smooth animations

Rounded corners

Soft shadows

Frosted glass where appropriate

Material 3 inspired

Mobile-first

Do NOT create a logo.

The app name should simply appear as:

BlueBox

Use elegant typography.

Authentication

There must be NO Login Page.

No Signup.

No Authentication.

When the app opens:

Splash Screen

↓

Bluetooth Permission Screen

↓

Search Nearby Devices

↓

Device Selection

↓

Chat Screen

Splash Screen

Simple.

Black background.

Centered text:

BlueBox

Subtitle:

Offline Bluetooth Messenger

Loading animation underneath.

Automatically navigate after a few seconds.

Bluetooth Permission Screen

Explain why Bluetooth permissions are required.

Buttons:

Enable Bluetooth

Grant Nearby Device Permission

Grant File Permission

Grant Notification Permission

Continue

Nearby Devices Screen

This is the first major screen.

Title:

Nearby Devices

Search bar:

Search nearby devices...

Bluetooth scanning animation.

Mock nearby devices displayed as cards.

Each card contains:

• Device Name

• User Name

• Bluetooth Signal Strength

• Device Type Icon

• Online Indicator

• Last Seen

• Battery Percentage (mock)

Connect Button

Show:

Currently Connected Device

Previously Connected Devices

Recently Seen Devices

Pull to Refresh animation.

Floating Action Button:

Scan Again

Main Chat Screen

Modern messaging interface.

Header:

Back Button

Profile Picture Placeholder

User Name

Bluetooth Connection Strength

Online/Offline Status

Video Call Button (disabled)

Voice Call Button (disabled)

Three Dot Menu

Messages

Support:

Incoming

Outgoing

Date separators

Time

Seen

Delivered

Pending

Failed

Long press message actions:

Reply

Forward

Delete

Copy

Pin

Star

React

Bottom Input Area

Attachment Button

Emoji Button

Voice Record Button

Text Field

Send Button

Typing animation placeholder.

Chat Features

Create UI support for:

Private Messaging

Group Messaging

Pinned Messages

Starred Messages

Replies

Forward Messages

Message Search

Message Reactions

Typing Indicator

Seen Status

Delivered Status

Unread Badge

Message Selection Mode

Delete for Me

Delete for Everyone

Message Info Screen

Message Timestamp

Large Emoji Messages

Group Chat Screen

Header

Group Name

Member Count

Bluetooth Icon

Online Members

Search Messages

Group Avatar Placeholder

Tabs

Chats

Media

Files

Members

Pinned

Group Settings

Member List

Admin Badge

Owner Badge

Mute Group

Leave Group

File Sharing UI

Support preview cards for:

Images

Videos

Documents

Audio

Voice Notes

ZIP

PDF

APK

Contacts

Location

Every transfer card should display:

Progress Bar

Transfer Speed

Estimated Time

Pause

Resume

Cancel

Completed

Failed

Waiting

Voice Notes

Modern waveform animation.

Playback controls.

Duration.

Forward.

Delete.

Reply.

Profile Screen

No login.

Editable profile.

Fields:

Name

Bluetooth Nickname

Status

About

Theme

Language

Notification Toggle

Storage Usage

Bluetooth Device Name

Connection History

Shared Files Count

Messages Sent

Messages Received

Reset Settings

Settings Screen

Bluetooth

Enable Bluetooth

Discoverable Mode

Device Visibility

Auto Connect

Auto Reconnect

Nearby Scan Interval

Battery Saver

Notifications

Dark Theme

Light Theme

System Theme

Chat Backup (Disabled)

Storage

Encryption

About

Privacy

Experimental Features

Search Screen

Search:

People

Messages

Files

Media

Groups

Documents

Links

Voice Notes

Use filters.

Media Gallery

Tabs:

Images

Videos

Documents

Voice Notes

Audio

GIFs

Files

Grid layout.

Preview modal.

Notification Screen

Recent Notifications

New Device Nearby

File Received

Group Invitation

Transfer Completed

Transfer Failed

Connection Lost

Connection Restored

Unread Badge

Mark All Read

Connected Devices Screen

Show all active Bluetooth connections.

Each device card includes:

Name

Bluetooth Address

Signal Strength

Battery

Connected Since

Transfer Status

Disconnect Button

Online/Offline Status

Display mock status indicators:

Online

Offline

Connecting

Discoverable

Busy

Do Not Disturb

Away

Recently Active

Bluetooth Status Components

Create reusable UI widgets for:

Scanning

Connecting

Connected

Disconnected

Searching

Retrying

Signal Strength

Pairing

Paired

Encrypted Connection

Empty States

Design elegant empty pages.

Examples:

No Devices Found

No Messages

No Files

No Groups

Bluetooth Disabled

Permission Denied

Connection Lost

Animations

Use smooth animations throughout:

Fade

Slide

Scale

Ripple

Loading Skeletons

Shimmer Effects

Bluetooth Scan Pulse

Typing Animation

File Progress Animation

Page Transition

Bottom Sheet Animation

Modal Animation

Micro Interactions

Bottom Navigation

Five tabs.

Chats

Nearby

Groups

Files

Settings

Floating Action Buttons

Chats

New Chat

Groups

Create Group

Nearby

Scan Devices

Files

Share File

Components

Create reusable components.

Buttons

Cards

Dialogs

Bottom Sheets

Snackbars

Modals

Profile Tiles

Status Chips

Transfer Cards

Message Bubbles

Search Bars

Loading Placeholders

Device Cards

Notification Cards

File Cards

Accessibility

Support:

Large Fonts

Screen Readers

High Contrast

Reduced Motion

Keyboard Navigation

Touch Friendly

Responsive Layout

Responsiveness

Optimise for:

Android Phones

Android Tablets

Foldable Devices

Landscape Mode

Desktop Layout (optional)

Development Requirements

Use Flutter-inspired Material 3 design patterns.

Use mock JSON data for every screen.

Organise the project with reusable widgets and clean component architecture.

Keep the UI modular, scalable, and easy to integrate with a future Bluetooth backend.

Do not include any backend logic or API integrations.

The output should resemble a polished production application with realistic interactions, placeholders, transitions, and sample content, ready for backend integration in the next development phase.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/3fa7eadb-b1e3-4685-b8df-6269f7550dca).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

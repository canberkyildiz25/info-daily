---
title: "What Is a VPN, and Do You Really Need One?"
excerpt: "A VPN hides your traffic from your internet provider and the local network, and shows all of it to the VPN company instead. Here is what it does and doesn't protect, why public Wi-Fi is less risky than it was, and how the EFF says to judge a provider."
date: "2025-10-21"
updatedAt: "2026-12-01"
author: "InfoDaily Editorial Team"
coverImage: "https://images.pexels.com/photos/5117989/pexels-photo-5117989.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
tags: ["VPN", "public Wi-Fi", "online privacy", "HTTPS", "EFF"]
---

**Rewritten 1 December 2026.** An earlier version of this guide included a price table and claims we could not confirm. What follows is based on the Electronic Frontier Foundation's and the US Federal Trade Commission's guidance, linked throughout. We do not recommend a specific VPN.

VPN advertising suggests you need one to be safe online. The digital rights group EFF, in its [Surveillance Self-Defense guide](https://ssd.eff.org/module/choosing-vpn-thats-right-you), says ads that present a VPN as the only tool you need "vastly oversell the benefits of VPNs." A VPN does one job well. Whether you need that job done depends on who you are trying to hide your traffic from.

## What a VPN Actually Does

A VPN sends your internet traffic through the VPN company's servers. To the websites you visit, your traffic appears to come from the VPN rather than from your internet provider, which hides your IP address. In the EFF's words, a VPN "hides your outgoing traffic from your ISP and the local network owner."

So it is useful when the network you are on is the problem: a provider you don't trust, or a Wi-Fi network run by someone else.

## What It Doesn't Do

- **It doesn't hide your traffic from the VPN company.** The EFF puts it bluntly: while a VPN hides your browsing from the ISP, "it's all visible to the VPN provider." You are moving your trust, not removing the need for it.
- **It doesn't make you anonymous.** The EFF says a VPN "is not a tool for anonymity."
- **It doesn't keep your data from the authorities.** VPN providers receive law enforcement requests too, the EFF notes, and "many VPN providers save as much information as ISPs do."

It also does nothing about the threats [CISA](https://www.cisa.gov/secure-our-world) puts first: phishing, weak passwords and out-of-date software. Our guides to [phishing](/technology/how-to-spot-a-phishing-email-before-it-is-too-late) and [password managers](/technology/best-password-managers-to-keep-your-accounts-safe) cover those.

## Public Wi-Fi Is Less Risky Than It Used to Be

The usual reason given for a VPN is the café or airport network. That argument has weakened. The FTC [explains](https://consumer.ftc.gov/articles/are-public-wi-fi-networks-safe-what-you-need-know) that public Wi-Fi used to be risky because most websites didn't encrypt traffic. "Today, most websites do use encryption," it says, so "connecting through a public Wi-Fi network is usually safe."

The EFF agrees that a VPN on public Wi-Fi "isn't as necessary for everyone anymore," with one caveat. HTTPS encryption protects what you send, but not the metadata: the names of the sites you visit and when are still visible to whoever runs the network. A VPN hides that.

The FTC adds a warning a VPN won't fix: scammers set up fake websites with encryption too. A padlock in the address bar means the connection is encrypted, not that the site is genuine.

## How to Judge a VPN Provider

If you decide you want one, the EFF suggests checking:

- **Who runs it.** Does the company name its founders and staff? Do security professionals vouch for it? The EFF warns: "Do not assume that just because a VPN app is available on an official storefront that it's safe."
- **How it makes money.** Some VPNs are free but "sell your data." Be wary of any service with no obvious business model.
- **What it logs.** "A VPN company might log your data if it doesn't specifically rule it out in its privacy policy."
- **Whether its claims are checked.** Look for independent security audits, though the EFF notes there is "no certainty that the practices aren't changed after the audit."
- **Where it operates.** Note which countries the company does business in, since their laws apply to it.
- **Which protocol it uses.** OpenVPN or WireGuard are fine. Avoid outdated ones such as PPTP.
- **How you pay.** Paying by card links your identity to the account.

The EFF itself says it "cannot vouch for any VPN or ratings," which is a good reason to be sceptical of anyone who ranks them confidently.

## Most People Can Skip It; Choose Carefully If You Can't

For everyday browsing on sites that use HTTPS, a VPN adds little, and you hand your browsing history to the VPN company instead of your provider. It earns its keep when you don't trust the network you are on, or you need to hide which sites you visit from your provider or the network owner. In that case, choose a provider by who runs it and what it logs, not by its advertising.

**Sources**

- [EFF Surveillance Self-Defense — Choosing the VPN that's right for you](https://ssd.eff.org/module/choosing-vpn-thats-right-you)
- [FTC — Are public Wi-Fi networks safe? What you need to know](https://consumer.ftc.gov/articles/are-public-wi-fi-networks-safe-what-you-need-know)
- [CISA — Secure Our World](https://www.cisa.gov/secure-our-world)

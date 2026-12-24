import { useState, useEffect } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Download,
  Instagram,
  Link2,
  Lock,
  Mail,
  MessageCircle,
  Send,
  Share2,
} from 'lucide-react';
import { COPY } from '../config/brand.js';
import { api } from '../lib/api.js';
import {
  generateGreetingCardBlob,
  generateInstagramStoryBlob,
  triggerBlobDownload,
} from '../lib/canvasCard.js';

export default function SharePanel({
  gift,
  mode = 'sender', // 'sender' | 'recipient'
  giftCode = null,
}) {
  const shareUrl = gift.shareUrl || `${window.location.origin}/g/${gift.id}`;

  const [copiedLink, setCopiedLink] = useState(false);
  const [recipientEmail, setRecipientEmail] = useState('');
  const [emailBusy, setEmailBusy] = useState(false);
  const [emailStatus, setEmailStatus] = useState(null); // { type: 'success' | 'error' | 'unconfigured', text }
  const [emailConfigured, setEmailConfigured] = useState(null);

  const [whatsappMessage, setWhatsappMessage] = useState(
    COPY.share.whatsappTemplate(shareUrl)
  );

  const [storyBlob, setStoryBlob] = useState(null);
  const [storyPreviewUrl, setStoryPreviewUrl] = useState(null);
  const [storyBusy, setStoryBusy] = useState(false);

  const [cardBusy, setCardBusy] = useState(false);

  // Sync WhatsApp message if shareUrl changes
  useEffect(() => {
    setWhatsappMessage(COPY.share.whatsappTemplate(shareUrl));
  }, [shareUrl]);

  // Check whether backend email delivery is configured (honest status!)
  useEffect(() => {
    if (mode !== 'sender') return undefined;
    let active = true;
    api
      .health()
      .then((h) => {
        if (active) setEmailConfigured(Boolean(h?.emailConfigured));
      })
      .catch(() => {
        if (active) setEmailConfigured(null);
      });
    return () => {
      active = false;
    };
  }, [mode]);

  // Clean up object URL on unmount
  useEffect(() => {
    return () => {
      if (storyPreviewUrl) URL.revokeObjectURL(storyPreviewUrl);
    };
  }, [storyPreviewUrl]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const input = document.createElement('input');
      input.value = shareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      input.remove();
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2400);
  };

  const handleSendEmail = async (e) => {
    e.preventDefault();
    setEmailStatus(null);
    const trimmed = recipientEmail.trim();
    if (!trimmed) {
      setEmailStatus({ type: 'error', text: 'Please enter the recipient’s email address.' });
      return;
    }

    setEmailBusy(true);
    try {
      const res = await api.sendEmail(gift.id, trimmed);
      setEmailStatus({
        type: 'success',
        text: res.message || 'Your hug has been sent by email.',
      });
      setRecipientEmail('');
    } catch (err) {
      if (err.code === 'EMAIL_NOT_CONFIGURED' || err.status === 503) {
        setEmailConfigured(false);
        setEmailStatus({
          type: 'unconfigured',
          text:
            err.message ||
            'Email delivery is not configured on the server yet. Use Copy Link or WhatsApp for now.',
        });
      } else {
        setEmailStatus({
          type: 'error',
          text: err.message || 'Could not send email. Please check the address and try again.',
        });
      }
    } finally {
      setEmailBusy(false);
    }
  };

  const handleWhatsApp = () => {
    const encoded = encodeURIComponent(whatsappMessage);
    window.open(`https://wa.me/?text=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  const ensureStoryBlob = async () => {
    if (storyBlob) return storyBlob;
    setStoryBusy(true);
    try {
      const blob = await generateInstagramStoryBlob({
        occasion: gift.occasion,
        receiverName: gift.receiverName,
        senderName: gift.senderName,
        message: gift.message,
      });
      if (blob) {
        setStoryBlob(blob);
        const url = URL.createObjectURL(blob);
        setStoryPreviewUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return url;
        });
      }
      return blob;
    } finally {
      setStoryBusy(false);
    }
  };

  const handleDownloadStory = async () => {
    const blob = await ensureStoryBlob();
    if (blob) {
      triggerBlobDownload(
        blob,
        `aeora-story-${gift.receiverName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`
      );
    }
  };

  const handleNativeShareStory = async () => {
    const blob = await ensureStoryBlob();
    if (!blob) return;
    const file = new File([blob], 'aeora-hug-story.png', { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({
          files: [file],
          title: 'Aeora — Hug in an Envelope',
          text: COPY.share.whatsappTemplate(shareUrl),
        });
      } catch {
        // User cancelled native share sheet
      }
    } else {
      triggerBlobDownload(blob, 'aeora-hug-story.png');
    }
  };

  const handleDownloadCard = async () => {
    setCardBusy(true);
    try {
      const blob = await generateGreetingCardBlob({
        occasion: gift.occasion,
        receiverName: gift.receiverName,
        senderName: gift.senderName,
        message: gift.message,
        giftCode: mode === 'recipient' ? giftCode : null,
      });
      if (blob) {
        triggerBlobDownload(
          blob,
          `aeora-card-${gift.receiverName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`
        );
      }
    } finally {
      setCardBusy(false);
    }
  };

  const supportsFileShare =
    typeof navigator !== 'undefined' && typeof navigator.canShare === 'function';

  return (
    <div className="share-panel">
      {/* Copy Unique Link (Sender Mode) */}
      {mode === 'sender' && (
        <div className="share-card share-card-highlight">
          <div className="share-card-head">
            <div className="share-icon-badge">
              <Link2 size={18} />
            </div>
            <div>
              <h3>Unique private gift link</h3>
              <p>Only the person who receives this link can open the envelope.</p>
            </div>
          </div>

          <div className="copy-link-bar">
            <input
              type="text"
              readOnly
              value={shareUrl}
              aria-label="Unique gift link"
              onFocus={(e) => e.target.select()}
            />
            <button type="button" className="btn-primary btn-sm" onClick={handleCopyLink}>
              {copiedLink ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
              <span>{copiedLink ? 'Copied' : 'Copy link'}</span>
            </button>
          </div>

          <div className="privacy-inline-note">
            <Lock size={13} />
            <span>{COPY.share.privacyNote}</span>
          </div>
        </div>
      )}

      <div className={`share-grid ${mode === 'recipient' ? 'is-compact' : ''}`}>
        {/* A. Email Delivery (Sender Mode) */}
        {mode === 'sender' && (
          <div className="share-card">
            <div className="share-card-head">
              <div className="share-icon-badge">
                <Mail size={18} />
              </div>
              <div>
                <h3>Send by Email</h3>
                <p>Subject: “{COPY.share.emailSubject}”</p>
              </div>
            </div>

            <p className="share-preview-quote">“{COPY.share.emailBody}”</p>

            <form onSubmit={handleSendEmail} className="share-email-form">
              <input
                type="email"
                placeholder="recipient@example.com"
                value={recipientEmail}
                onChange={(e) => setRecipientEmail(e.target.value)}
                required
                aria-label="Recipient email address"
              />
              <button
                type="submit"
                className="btn-primary"
                disabled={emailBusy}
              >
                <Send size={15} aria-hidden="true" />
                <span>{emailBusy ? 'Sending…' : 'Send email'}</span>
              </button>
            </form>

            {emailConfigured === false && !emailStatus && (
              <p className="share-status is-warning">
                <AlertCircle size={14} />
                <span>
                  Email service isn’t configured on this server yet (needs{' '}
                  <code>RESEND_API_KEY</code> or SMTP env vars). Copy Link & WhatsApp work right away.
                </span>
              </p>
            )}

            {emailStatus && (
              <p
                className={`share-status ${
                  emailStatus.type === 'success'
                    ? 'is-success'
                    : emailStatus.type === 'unconfigured'
                    ? 'is-warning'
                    : 'is-error'
                }`}
                role="status"
              >
                {emailStatus.type === 'success' ? (
                  <Check size={14} />
                ) : (
                  <AlertCircle size={14} />
                )}
                <span>{emailStatus.text}</span>
              </p>
            )}

            <p className="share-micro-note">
              Recipient email is sent once and never stored in our database.
            </p>
          </div>
        )}

        {/* B. WhatsApp Sharing (Sender Mode) */}
        {mode === 'sender' && (
          <div className="share-card">
            <div className="share-card-head">
              <div className="share-icon-badge whatsapp">
                <MessageCircle size={18} />
              </div>
              <div>
                <h3>Share on WhatsApp</h3>
                <p>Edit the note before sending if you’d like.</p>
              </div>
            </div>

            <textarea
              rows={3}
              value={whatsappMessage}
              onChange={(e) => setWhatsappMessage(e.target.value)}
              aria-label="WhatsApp message"
              className="share-textarea"
            />

            <button
              type="button"
              className="btn-outline-dark full-width"
              onClick={handleWhatsApp}
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>Open WhatsApp</span>
            </button>
          </div>
        )}

        {/* C. Instagram Story Generator (9:16) */}
        <div className="share-card share-card-story">
          <div className="share-card-head">
            <div className="share-icon-badge insta">
              <Instagram size={18} />
            </div>
            <div>
              <h3>Instagram Story (9:16)</h3>
              <p>Generate a festive keepsake ready for Stories.</p>
            </div>
          </div>

          {storyPreviewUrl && (
            <div className="story-preview-frame">
              <img src={storyPreviewUrl} alt="Instagram Story preview" />
            </div>
          )}

          <div className="story-btn-row">
            <button
              type="button"
              className="btn-primary"
              onClick={handleDownloadStory}
              disabled={storyBusy}
            >
              <Download size={15} aria-hidden="true" />
              <span>
                {storyBusy
                  ? 'Creating…'
                  : storyPreviewUrl
                  ? 'Download story'
                  : 'Create story image'}
              </span>
            </button>

            {supportsFileShare && (
              <button
                type="button"
                className="btn-outline-dark"
                onClick={handleNativeShareStory}
                disabled={storyBusy}
              >
                <Share2 size={15} aria-hidden="true" />
                <span>Share</span>
              </button>
            )}
          </div>

          <ol className="story-instructions">
            <li>Save the 9:16 image above to your device.</li>
            <li>Open Instagram Stories and select the saved image.</li>
            <li>
              Tap the <strong>Stickers</strong> icon → choose <strong>Link</strong> → paste your
              gift link.
            </li>
          </ol>
        </div>

        {/* E. Download High-Res Greeting Card */}
        <div className="share-card share-card-download">
          <div className="share-card-head">
            <div className="share-icon-badge">
              <Download size={18} />
            </div>
            <div>
              <h3>Download Greeting Card</h3>
              <p>Save a high-resolution PNG keepsake to print or share.</p>
            </div>
          </div>

          <button
            type="button"
            className="btn-outline-dark full-width"
            onClick={handleDownloadCard}
            disabled={cardBusy}
          >
            <Download size={16} aria-hidden="true" />
            <span>{cardBusy ? 'Rendering high-res card…' : 'Download card PNG'}</span>
          </button>

          {mode === 'recipient' && (
            <button
              type="button"
              className="text-link-btn inline-link dark"
              onClick={handleCopyLink}
            >
              {copiedLink ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              <span>{copiedLink ? 'Gift link copied' : 'Copy gift link'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

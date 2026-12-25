import { useState, useEffect } from 'react';
import {
  Check,
  Copy,
  Download,
  Instagram,
  Link2,
  Lock,
  MessageCircle,
  Send,
  Share2,
} from 'lucide-react';
import { COPY } from '../config/brand.js';
import {
  generateGreetingCardBlob,
  generateInstagramStoryBlob,
  triggerBlobDownload,
} from '../lib/canvasCard.js';

async function copyTextSafe(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const input = document.createElement('textarea');
      input.value = text;
      input.setAttribute('readonly', '');
      input.style.position = 'fixed';
      input.style.opacity = '0';
      document.body.appendChild(input);
      input.select();
      const ok = document.execCommand('copy');
      input.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

export default function SharePanel({
  gift,
  mode = 'sender', // 'sender' | 'recipient'
}) {
  const shareUrl = gift.shareUrl || `${window.location.origin}/g/${gift.id}`;

  const [copiedLink, setCopiedLink] = useState(false);

  const [whatsappMessage, setWhatsappMessage] = useState(
    COPY.share.whatsappTemplate(shareUrl)
  );
  const [instaDmMessage, setInstaDmMessage] = useState(
    COPY.share.whatsappTemplate(shareUrl)
  );
  const [instaDmCopied, setInstaDmCopied] = useState(false);

  const [storyBlob, setStoryBlob] = useState(null);
  const [storyPreviewUrl, setStoryPreviewUrl] = useState(null);
  const [storyBusy, setStoryBusy] = useState(false);

  const [cardBusy, setCardBusy] = useState(false);

  // Sync messages if shareUrl changes
  useEffect(() => {
    const templ = COPY.share.whatsappTemplate(shareUrl);
    setWhatsappMessage(templ);
    setInstaDmMessage(templ);
  }, [shareUrl]);

  // Clean up object URL on unmount
  useEffect(() => {
    return () => {
      if (storyPreviewUrl) URL.revokeObjectURL(storyPreviewUrl);
    };
  }, [storyPreviewUrl]);

  const handleCopyLink = async () => {
    await copyTextSafe(shareUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2400);
  };

  const handleInstagramDm = async () => {
    await copyTextSafe(instaDmMessage);
    setInstaDmCopied(true);
    setTimeout(() => setInstaDmCopied(false), 4000);
    window.open('https://www.instagram.com/direct/inbox/', '_blank', 'noopener,noreferrer');
  };

  const handleNativeShareDm = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Aeora — Hug in an Envelope',
          text: instaDmMessage,
          url: shareUrl,
        });
      } catch {
        // User cancelled native share sheet
      }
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
        giftCode: null,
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
            <button type="button" className="btn-primary-gold btn-sm" onClick={handleCopyLink}>
              {copiedLink ? <Check size={15} /> : <Copy size={15} />}
              <span>{copiedLink ? 'Copied!' : 'Copy link'}</span>
            </button>
          </div>

          <div className="privacy-inline-note">
            <Lock size={13} />
            <span>{COPY.share.privacyNote}</span>
          </div>
        </div>
      )}

      <div className={`share-grid ${mode === 'recipient' ? 'is-compact' : ''}`}>
        {/* A. Instagram DM Sharing (Sender Mode) */}
        {mode === 'sender' && (
          <div className="share-card">
            <div className="share-card-head">
              <div className="share-icon-badge insta">
                <Instagram size={18} />
              </div>
              <div>
                <h3>Send via Instagram DM</h3>
                <p>Edit the note, then paste it directly in your friend’s DM.</p>
              </div>
            </div>

            <textarea
              rows={3}
              value={instaDmMessage}
              onChange={(e) => setInstaDmMessage(e.target.value)}
              aria-label="Instagram DM message"
              className="share-textarea"
            />

            <div className="story-btn-row">
              <button
                type="button"
                className="btn-primary-gold"
                onClick={handleInstagramDm}
              >
                <Send size={15} />
                <span>{instaDmCopied ? 'Copied! Open DM' : 'Copy & open Instagram DM'}</span>
              </button>

              {typeof navigator !== 'undefined' && typeof navigator.share === 'function' && (
                <button
                  type="button"
                  className="btn-secondary-glass"
                  onClick={handleNativeShareDm}
                >
                  <Share2 size={15} />
                  <span>Share</span>
                </button>
              )}
            </div>

            {instaDmCopied && (
              <p className="share-status is-success" role="status">
                <Check size={14} />
                <span>Message & link copied — paste it into their Instagram DM!</span>
              </p>
            )}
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
              className="btn-secondary-glass full-width"
              onClick={handleWhatsApp}
            >
              <MessageCircle size={16} />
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
              className="btn-primary-gold"
              onClick={handleDownloadStory}
              disabled={storyBusy}
            >
              <Download size={15} />
              <span>
                {storyBusy
                  ? 'Creating…'
                  : storyPreviewUrl
                  ? 'Download Story'
                  : 'Create Story Image'}
              </span>
            </button>

            {supportsFileShare && (
              <button
                type="button"
                className="btn-secondary-glass"
                onClick={handleNativeShareStory}
                disabled={storyBusy}
              >
                <Share2 size={15} />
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
            className="btn-secondary-glass full-width"
            onClick={handleDownloadCard}
            disabled={cardBusy}
          >
            <Download size={16} />
            <span>{cardBusy ? 'Rendering high-res card…' : 'Download Card PNG'}</span>
          </button>

          {mode === 'recipient' && (
            <button
              type="button"
              className="btn-text-gold"
              onClick={handleCopyLink}
            >
              {copiedLink ? <Check size={14} /> : <Copy size={14} />}
              <span>{copiedLink ? 'Gift link copied' : 'Copy gift link'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

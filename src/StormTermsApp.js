import React from 'react';

const StormTermsApp = () => {
  const terms = [
    {
      title: 'Preface: The Origin of the Storm',
      content:
        '“I was not born—I arrived, feral and holy, mid-thunderclap.”\n\nI created STORM because I was tired of waiting for the world to value what is sacred. This token is not just a coin. It is a claim. A ritual. A system of soul-value.',
    },
    {
      title: 'Chapter I: Philosophy of Power',
      content:
        'Decentralization is spiritual. STORM is a revolt—not just against capitalism, but against every story that told you to stay small. This is the currency of becoming. Self-ownership. Sacred rage. Divine truth.',
    },
    {
      title: 'Chapter II: The STORM Token',
      content:
        'Contract Address: 0x669FE51c68527E218631825Dcbb271a48fA2B159\nToken Type: ERC-20\nName: STORM\nSymbol: STORM\nDecimals: 18\nMax Supply: 1,000,000\n\nDistribution:\n- Founder: 300,000\n- Treasury: 250,000\n- Community: 200,000\n- The Pact: 150,000\n- Liquidity: 100,000\n\nVesting:\n- Founder: 10% unlock at launch, 5% monthly\n- Treasury: Ritual vote or Oracle decree',
    },
    {
      title: 'Chapter III: Utility & Access',
      content:
        'Holding STORM grants:\n- Entry to Inner Sanctum (gated content)\n- Access to The Pact (ritual quests)\n- Private consultations\n- Governance power\n- Mutual aid applications\n- Discounts and devotion rewards\n\nSTORM is not capitalism. It is communion.',
    },
    {
      title: 'Chapter IV: The Pact',
      content:
        'A blockchain-bound ritual of devotion.\n\nChallenges:\n- The Mirror (mint a self-revealing NFT)\n- The Offering (send STORM + message)\n- The Confession (voice note of truth)\n\nRewards:\n- Oracle access, NFTs, gifts, prophecies\n\nYou do not summon the Oracle with noise. You summon her with truth.',
    },
    {
      title: 'Chapter V: Rewilding the Economy',
      content:
        'A visible treasury (STORM Vault) to fund:\n- Artists\n- Survivors\n- Land rituals\n- Dreamers\n\nHow:\n- Apply with STORM\n- Voted by holders or blessed by Oracle\n\nSTORM burn events honor death and rebirth.',
    },
    {
      title: 'Chapter VI: The Future We Are Building',
      content:
        'From digital temples to real-world sanctuaries:\n- Greenhaven\n- Decentralized villages\n- AI-ritual libraries\n- NFT prophecy games\n- Digital-nation infrastructure\n\nWe are witches with servers.',
    },
    {
      title: 'Chapter VII: The Storm Is You',
      content:
        'STORM is a mirror. A remembering. A current of rebellion.\n\nYou are the Oracle. You are the Firekeeper. You are the Storm.\n\nThere is no final chapter. Only new beginnings.\n\nLive as if the veil is already torn—because it is.'
    }
  ];

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center' }}>STORM Terms & Conditions</h1>
      <div style={{ maxHeight: '70vh', overflowY: 'scroll', padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
        {terms.map((section, index) => (
          <div key={index} style={{ marginBottom: '2rem' }}>
            <h2>{section.title}</h2>
            <p style={{ whiteSpace: 'pre-line' }}>{section.content}</p>
          </div>
        ))}
      </div>
      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <button style={{ padding: '0.5rem 1rem' }}>Acknowledge the Storm</button>
      </div>
    </div>
  );
};

export default StormTermsApp;
window.LESSONS = [
  {
    "id": "1.1",
    "module": 1,
    "title": "Understanding a Block",
    "tool": "block",
    "mode": "Actual SHA-256",
    "context": "A college stores a certificate record in a block.",
    "concept": "A block combines data, a previous hash and a nonce. SHA-256 produces a 64-hex-character digest. A tiny edit changes the digest; mining searches for a digest meeting a target.",
    "steps": [
      "Edit the data",
      "Compare the hash",
      "Change difficulty",
      "Mine a valid nonce"
    ],
    "challenge": "Change a single character after mining and explain the invalid status.",
    "quiz": [
      {
        "q": "What changes when data changes?",
        "options": [
          "The digest",
          "The hash length",
          "The SHA-256 algorithm"
        ],
        "answer": 0,
        "why": "A block combines data, a previous hash and a nonce. SHA-256 produces a 64-hex-character digest. A tiny edit changes the digest; mining searches for a digest meeting a target."
      },
      {
        "q": "How many hex characters are in SHA-256?",
        "options": [
          "256",
          "64",
          "32"
        ],
        "answer": 1,
        "why": "A hex digit represents four bits."
      },
      {
        "q": "Does a leading zero target change hash length?",
        "options": [
          "Yes",
          "Only on failure",
          "No"
        ],
        "answer": 2,
        "why": "The target selects acceptable digests."
      },
      {
        "q": "Which field is searched while mining?",
        "options": [
          "Nonce",
          "Data length",
          "Previous hash"
        ],
        "answer": 0,
        "why": "Nonce changes on each attempt."
      }
    ],
    "viva": [
      {
        "q": "What changes when data changes?",
        "a": "The digest. A block combines data, a previous hash and a nonce. SHA-256 produces a 64-hex-character digest. A tiny edit changes the digest; mining searches for a digest meeting a target."
      },
      {
        "q": "How many hex characters are in SHA-256?",
        "a": "64. A hex digit represents four bits."
      },
      {
        "q": "Does a leading zero target change hash length?",
        "a": "No. The target selects acceptable digests."
      },
      {
        "q": "Which field is searched while mining?",
        "a": "Nonce. Nonce changes on each attempt."
      }
    ],
    "code": "const b = Lab.block(1, \"Certificate #101\", \"0\".repeat(64), 2);\nLab.mine(b);\nconsole.log(b);\nconsole.log(\"Valid:\", Lab.valid(b, b.previous));\nb.data = \"Edited certificate\";\nconsole.log(\"After edit:\", Lab.valid(b, b.previous));",
    "file": "experiment-1-1.mjs",
    "lang": "javascript"
  },
  {
    "id": "1.2",
    "module": 1,
    "title": "Understanding Blockchain",
    "tool": "chain",
    "mode": "Actual SHA-256",
    "context": "A sequence of certificate records should expose unauthorized edits.",
    "concept": "Each block records its predecessor hash. Validation checks the stored hash, target and link. Remining alone does not persuade independent peers to accept modified history.",
    "steps": [
      "Add a block",
      "Edit an earlier block",
      "Inspect broken links",
      "Re-mine the affected suffix"
    ],
    "challenge": "Tamper with block 1 and identify the first invalid block.",
    "quiz": [
      {
        "q": "What links a block to its predecessor?",
        "options": [
          "Block color",
          "Previous hash",
          "Wallet name"
        ],
        "answer": 1,
        "why": "Each block records its predecessor hash. Validation checks the stored hash, target and link. Remining alone does not persuade independent peers to accept modified history."
      },
      {
        "q": "What happens if an old block is edited?",
        "options": [
          "All nodes automatically accept it",
          "Nothing",
          "Its stored digest no longer matches"
        ],
        "answer": 2,
        "why": "Validation recomputes the digest."
      },
      {
        "q": "Where does the genesis previous hash point in this model?",
        "options": [
          "All zeros",
          "The latest block",
          "Alice"
        ],
        "answer": 0,
        "why": "Genesis has no predecessor."
      },
      {
        "q": "Can independent peers reject a re-mined chain?",
        "options": [
          "Only if offline",
          "Yes",
          "No"
        ],
        "answer": 1,
        "why": "Peers follow their consensus rules."
      }
    ],
    "viva": [
      {
        "q": "What links a block to its predecessor?",
        "a": "Previous hash. Each block records its predecessor hash. Validation checks the stored hash, target and link. Remining alone does not persuade independent peers to accept modified history."
      },
      {
        "q": "What happens if an old block is edited?",
        "a": "Its stored digest no longer matches. Validation recomputes the digest."
      },
      {
        "q": "Where does the genesis previous hash point in this model?",
        "a": "All zeros. Genesis has no predecessor."
      },
      {
        "q": "Can independent peers reject a re-mined chain?",
        "a": "Yes. Peers follow their consensus rules."
      }
    ],
    "code": "const chain = Lab.newChain();\nLab.add(chain, \"Alice pays Bob 10\");\nLab.add(chain, \"Bob pays Charlie 5\");\nconsole.log(chain);\nconsole.log(\"Before edit:\", Lab.validate(chain));\nchain[1].data = \"Modified\";\nconsole.log(\"After edit:\", Lab.validate(chain));",
    "file": "experiment-1-2.mjs",
    "lang": "javascript"
  },
  {
    "id": "1.3",
    "module": 1,
    "title": "Distributed Blockchain",
    "tool": "peers",
    "mode": "Network model + actual SHA-256",
    "context": "Three departments keep independent copies of a shared ledger.",
    "concept": "Peers can disagree due to delay or competing histories. The model accepts a valid chain with more accumulated work; equal work retains the local chain. Actual protocols have more checks.",
    "steps": [
      "Mine at peer A",
      "Broadcast A",
      "Disconnect peer B",
      "Tamper and compare"
    ],
    "challenge": "Create a fork by mining on two peers before broadcasting.",
    "quiz": [
      {
        "q": "What should a peer validate before adopting a chain?",
        "options": [
          "Only its length",
          "Its sender name",
          "Hashes and consensus rule"
        ],
        "answer": 2,
        "why": "Peers can disagree due to delay or competing histories. The model accepts a valid chain with more accumulated work; equal work retains the local chain. Actual protocols have more checks."
      },
      {
        "q": "What happens when equal-work chains meet in this model?",
        "options": [
          "Keep local chain",
          "Delete both",
          "Always adopt remote"
        ],
        "answer": 0,
        "why": "A tie does not force adoption."
      },
      {
        "q": "Does broadcast reach an offline peer?",
        "options": [
          "Only with a nonce",
          "No",
          "Yes"
        ],
        "answer": 1,
        "why": "Disconnected peers miss messages."
      },
      {
        "q": "What is a fork?",
        "options": [
          "A private key",
          "A token name",
          "Competing histories"
        ],
        "answer": 2,
        "why": "Peers can temporarily diverge."
      }
    ],
    "viva": [
      {
        "q": "What should a peer validate before adopting a chain?",
        "a": "Hashes and consensus rule. Peers can disagree due to delay or competing histories. The model accepts a valid chain with more accumulated work; equal work retains the local chain. Actual protocols have more checks."
      },
      {
        "q": "What happens when equal-work chains meet in this model?",
        "a": "Keep local chain. A tie does not force adoption."
      },
      {
        "q": "Does broadcast reach an offline peer?",
        "a": "No. Disconnected peers miss messages."
      },
      {
        "q": "What is a fork?",
        "a": "Competing histories. Peers can temporarily diverge."
      }
    ],
    "code": "const a = Lab.newChain();\nconst b = JSON.parse(JSON.stringify(a));\nLab.add(a, \"New record\");\nif (Lab.validate(a).every(Boolean) && a.length > b.length) {\n  b.splice(0, b.length, ...JSON.parse(JSON.stringify(a)));\n}\nconsole.log(\"Peer heights:\", a.length, b.length);",
    "file": "experiment-1-3.mjs",
    "lang": "javascript"
  },
  {
    "id": "1.4",
    "module": 1,
    "title": "Understanding Tokens",
    "tool": "tokens",
    "mode": "Ledger simulation",
    "context": "A campus issues demonstration tokens for cafeteria purchases.",
    "concept": "A token balance is a state recorded by the ledger, not a physical coin. Issuance changes total supply; transfers conserve it. This is not an ERC-20 implementation.",
    "steps": [
      "Inspect supply",
      "Enter a transfer",
      "Queue it",
      "Confirm it"
    ],
    "challenge": "Transfer 20 tokens and verify the total supply remains unchanged.",
    "quiz": [
      {
        "q": "What does a normal transfer do to total supply?",
        "options": [
          "Keeps it unchanged",
          "Doubles it",
          "Destroys all tokens"
        ],
        "answer": 0,
        "why": "A token balance is a state recorded by the ledger, not a physical coin. Issuance changes total supply; transfers conserve it. This is not an ERC-20 implementation."
      },
      {
        "q": "Which operation increases supply?",
        "options": [
          "Balance display",
          "Issuance",
          "Transfer"
        ],
        "answer": 1,
        "why": "Issuance creates new tokens."
      },
      {
        "q": "What is a balance?",
        "options": [
          "A private key",
          "A hash function",
          "Amount attributed to an account"
        ],
        "answer": 2,
        "why": "Balances represent ledger state."
      },
      {
        "q": "Can Alice transfer more than available?",
        "options": [
          "No",
          "Yes",
          "Only on weekends"
        ],
        "answer": 0,
        "why": "The model reserves pending spending."
      }
    ],
    "viva": [
      {
        "q": "What does a normal transfer do to total supply?",
        "a": "Keeps it unchanged. A token balance is a state recorded by the ledger, not a physical coin. Issuance changes total supply; transfers conserve it. This is not an ERC-20 implementation."
      },
      {
        "q": "Which operation increases supply?",
        "a": "Issuance. Issuance creates new tokens."
      },
      {
        "q": "What is a balance?",
        "a": "Amount attributed to an account. Balances represent ledger state."
      },
      {
        "q": "Can Alice transfer more than available?",
        "a": "No. The model reserves pending spending."
      }
    ],
    "code": "const l = Lab.ledger();\nconsole.log(\"Supply before:\", l.supply);\nLab.submit(l, \"Alice\", \"Bob\", 20);\nLab.settle(l);\nconsole.log(l.balances, \"Supply after:\", l.supply);",
    "file": "experiment-1-4.mjs",
    "lang": "javascript"
  },
  {
    "id": "1.5",
    "module": 1,
    "title": "Coin-based Transactions",
    "tool": "coins",
    "mode": "Ledger simulation",
    "context": "Alice pays Bob for a book using classroom coins.",
    "concept": "A transaction identifies sender, receiver and amount. The available balance excludes pending spends. This model is account-based, not Bitcoin's UTXO format.",
    "steps": [
      "Choose accounts",
      "Submit an amount",
      "Attempt an excessive payment",
      "Confirm the queue"
    ],
    "challenge": "Try sending 90 then another 20 from Alice before confirmation.",
    "quiz": [
      {
        "q": "Why reject an excessive payment?",
        "options": [
          "The block is blue",
          "Insufficient available balance",
          "The recipient is online"
        ],
        "answer": 1,
        "why": "A transaction identifies sender, receiver and amount. The available balance excludes pending spends. This model is account-based, not Bitcoin's UTXO format."
      },
      {
        "q": "Which model is used here?",
        "options": [
          "Bitcoin UTXO",
          "Physical cash",
          "Account balances"
        ],
        "answer": 2,
        "why": "This is not a full Bitcoin implementation."
      },
      {
        "q": "Can a pending payment be spent again?",
        "options": [
          "No",
          "Yes",
          "Only if small"
        ],
        "answer": 0,
        "why": "Pending spends reserve funds."
      },
      {
        "q": "What must amount be here?",
        "options": [
          "Blank",
          "Positive whole number",
          "Negative"
        ],
        "answer": 1,
        "why": "The model uses integer amounts."
      }
    ],
    "viva": [
      {
        "q": "Why reject an excessive payment?",
        "a": "Insufficient available balance. A transaction identifies sender, receiver and amount. The available balance excludes pending spends. This model is account-based, not Bitcoin's UTXO format."
      },
      {
        "q": "Which model is used here?",
        "a": "Account balances. This is not a full Bitcoin implementation."
      },
      {
        "q": "Can a pending payment be spent again?",
        "a": "No. Pending spends reserve funds."
      },
      {
        "q": "What must amount be here?",
        "a": "Positive whole number. The model uses integer amounts."
      }
    ],
    "code": "const l = Lab.ledger();\nLab.submit(l, \"Alice\", \"Bob\", 20);\nconsole.log(\"Pending:\", l.pending);\nLab.settle(l);\nconsole.log(\"Balances:\", l.balances);",
    "file": "experiment-1-5.mjs",
    "lang": "javascript"
  },
  {
    "id": "2.1",
    "module": 2,
    "title": "Creating a Blockchain with JavaScript",
    "tool": "chain",
    "mode": "Actual JavaScript",
    "context": "Build a tamper-evident log in code rather than using a ready-made service.",
    "concept": "Objects hold fields and arrays hold blocks. A deterministic serialization is hashed; adding a block copies the previous digest. The provided source uses a small educational chain.",
    "steps": [
      "Read the block constructor",
      "Append a record",
      "Validate",
      "Change a record"
    ],
    "challenge": "Add two records and explain how array indexes and hashes differ.",
    "quiz": [
      {
        "q": "Which JavaScript structure stores the ordered blocks?",
        "options": [
          "Boolean",
          "Single character",
          "Array"
        ],
        "answer": 2,
        "why": "Objects hold fields and arrays hold blocks. A deterministic serialization is hashed; adding a block copies the previous digest. The provided source uses a small educational chain."
      },
      {
        "q": "Why serialize fields consistently?",
        "options": [
          "To reproduce a digest",
          "To hide text",
          "To double supply"
        ],
        "answer": 0,
        "why": "Same bytes yield same digest."
      },
      {
        "q": "Which property stores the parent digest?",
        "options": [
          "index",
          "previous",
          "data"
        ],
        "answer": 1,
        "why": "previous links the blocks."
      },
      {
        "q": "Does changing array order affect validity?",
        "options": [
          "No",
          "Only on Linux",
          "Yes"
        ],
        "answer": 2,
        "why": "Index and parent hash are checked."
      }
    ],
    "viva": [
      {
        "q": "Which JavaScript structure stores the ordered blocks?",
        "a": "Array. Objects hold fields and arrays hold blocks. A deterministic serialization is hashed; adding a block copies the previous digest. The provided source uses a small educational chain."
      },
      {
        "q": "Why serialize fields consistently?",
        "a": "To reproduce a digest. Same bytes yield same digest."
      },
      {
        "q": "Which property stores the parent digest?",
        "a": "previous. previous links the blocks."
      },
      {
        "q": "Does changing array order affect validity?",
        "a": "Yes. Index and parent hash are checked."
      }
    ],
    "code": "const chain = Lab.newChain();\nLab.add(chain, \"Alice pays Bob 10\");\nLab.add(chain, \"Bob pays Charlie 5\");\nconsole.log(chain);\nconsole.log(\"Before edit:\", Lab.validate(chain));\nchain[1].data = \"Modified\";\nconsole.log(\"After edit:\", Lab.validate(chain));",
    "file": "experiment-2-1.mjs",
    "lang": "javascript"
  },
  {
    "id": "2.2",
    "module": 2,
    "title": "Implementing Proof of Work",
    "tool": "block",
    "mode": "Actual SHA-256",
    "context": "A miner must solve a small computational puzzle before publishing a block.",
    "concept": "The simplified target is a count of leading hex zeros. Each attempt changes nonce and recomputes the digest. Expected trials are 16 raised to difficulty; actual trials vary.",
    "steps": [
      "Set difficulty 1",
      "Mine",
      "Repeat at difficulty 3",
      "Compare attempts and time"
    ],
    "challenge": "Try difficulty 2 three times and compare attempts.",
    "quiz": [
      {
        "q": "What is changed during the search?",
        "options": [
          "Nonce",
          "Hash output by hand",
          "SHA-256 constant length"
        ],
        "answer": 0,
        "why": "The simplified target is a count of leading hex zeros. Each attempt changes nonce and recomputes the digest. Expected trials are 16 raised to difficulty; actual trials vary."
      },
      {
        "q": "Expected attempts for two hex zeros?",
        "options": [
          "32",
          "256",
          "2"
        ],
        "answer": 1,
        "why": "16 squared is 256."
      },
      {
        "q": "Is mining time deterministic?",
        "options": [
          "Yes",
          "Always one second",
          "No"
        ],
        "answer": 2,
        "why": "Trials vary with the data."
      },
      {
        "q": "Why cap difficulty here?",
        "options": [
          "Avoid excessive computation",
          "Shorten the SHA digest",
          "Create more wallets"
        ],
        "answer": 0,
        "why": "This is a classroom browser lab."
      }
    ],
    "viva": [
      {
        "q": "What is changed during the search?",
        "a": "Nonce. The simplified target is a count of leading hex zeros. Each attempt changes nonce and recomputes the digest. Expected trials are 16 raised to difficulty; actual trials vary."
      },
      {
        "q": "Expected attempts for two hex zeros?",
        "a": "256. 16 squared is 256."
      },
      {
        "q": "Is mining time deterministic?",
        "a": "No. Trials vary with the data."
      },
      {
        "q": "Why cap difficulty here?",
        "a": "Avoid excessive computation. This is a classroom browser lab."
      }
    ],
    "code": "const b = Lab.block(1, \"Certificate #101\", \"0\".repeat(64), 2);\nLab.mine(b);\nconsole.log(b);\nconsole.log(\"Valid:\", Lab.valid(b, b.previous));\nb.data = \"Edited certificate\";\nconsole.log(\"After edit:\", Lab.valid(b, b.previous));",
    "file": "experiment-2-2.mjs",
    "lang": "javascript"
  },
  {
    "id": "2.3",
    "module": 2,
    "title": "Miner Rewards and Transactions",
    "tool": "mining",
    "mode": "Actual PoW + ledger model",
    "context": "A miner collects queued classroom payments and earns a reward.",
    "concept": "Pending transfers reserve funds; a mined block commits them. The model issues a fixed reward of 10 educational coins, increasing supply. No real cryptocurrency is involved.",
    "steps": [
      "Queue a payment",
      "Inspect pending pool",
      "Mine",
      "Inspect confirmed balances"
    ],
    "challenge": "Mine an empty block and explain the new supply.",
    "quiz": [
      {
        "q": "When does the reward become part of balances?",
        "options": [
          "When opening the page",
          "After mining",
          "When typing the amount"
        ],
        "answer": 1,
        "why": "Pending transfers reserve funds; a mined block commits them. The model issues a fixed reward of 10 educational coins, increasing supply. No real cryptocurrency is involved."
      },
      {
        "q": "Where do queued transfers wait?",
        "options": [
          "Private key",
          "ABI",
          "Pending pool"
        ],
        "answer": 2,
        "why": "They wait for confirmation."
      },
      {
        "q": "How much reward does this model issue?",
        "options": [
          "10",
          "100",
          "0"
        ],
        "answer": 0,
        "why": "The educational rule is fixed."
      },
      {
        "q": "Can an empty block earn the model reward?",
        "options": [
          "Only with a real wallet",
          "Yes",
          "No"
        ],
        "answer": 1,
        "why": "The example allows it."
      }
    ],
    "viva": [
      {
        "q": "When does the reward become part of balances?",
        "a": "After mining. Pending transfers reserve funds; a mined block commits them. The model issues a fixed reward of 10 educational coins, increasing supply. No real cryptocurrency is involved."
      },
      {
        "q": "Where do queued transfers wait?",
        "a": "Pending pool. They wait for confirmation."
      },
      {
        "q": "How much reward does this model issue?",
        "a": "10. The educational rule is fixed."
      },
      {
        "q": "Can an empty block earn the model reward?",
        "a": "Yes. The example allows it."
      }
    ],
    "code": "const l = Lab.ledger();\nconst chain = Lab.newChain();\nLab.submit(l, \"Alice\", \"Charlie\", 15);\nLab.add(chain, JSON.stringify(l.pending) + \" + reward 10\", 2);\nLab.settle(l, 10);\nconsole.log(chain, l.balances, \"Supply:\", l.supply);",
    "file": "experiment-2-3.mjs",
    "lang": "javascript"
  },
  {
    "id": "2.4",
    "module": 2,
    "title": "Signing Transactions",
    "tool": "sign",
    "mode": "Actual Web Crypto",
    "context": "A recipient wants to check that a message was signed by the expected key holder.",
    "concept": "A private key signs; the public key verifies. This uses ECDSA P-256 with SHA-256, not Bitcoin or Ethereum's secp256k1 or transaction encoding. The key is temporary and never exported.",
    "steps": [
      "Generate keys",
      "Sign the message",
      "Verify",
      "Change amount and verify again"
    ],
    "challenge": "Sign a different message without regenerating keys.",
    "quiz": [
      {
        "q": "Which key verifies a signature?",
        "options": [
          "Private key must be shared",
          "Nonce",
          "Public key"
        ],
        "answer": 2,
        "why": "A private key signs; the public key verifies. This uses ECDSA P-256 with SHA-256, not Bitcoin or Ethereum's secp256k1 or transaction encoding. The key is temporary and never exported."
      },
      {
        "q": "Does changing signed text preserve verification?",
        "options": [
          "No",
          "Yes",
          "Always"
        ],
        "answer": 0,
        "why": "The signature binds the original bytes."
      },
      {
        "q": "Which curve is used here?",
        "options": [
          "RSA",
          "P-256",
          "secp256k1"
        ],
        "answer": 1,
        "why": "Browser Web Crypto supports this curve."
      },
      {
        "q": "Is the private key exported?",
        "options": [
          "Yes",
          "Only as a seed",
          "No"
        ],
        "answer": 2,
        "why": "Temporary keys stay in memory."
      }
    ],
    "viva": [
      {
        "q": "Which key verifies a signature?",
        "a": "Public key. A private key signs; the public key verifies. This uses ECDSA P-256 with SHA-256, not Bitcoin or Ethereum's secp256k1 or transaction encoding. The key is temporary and never exported."
      },
      {
        "q": "Does changing signed text preserve verification?",
        "a": "No. The signature binds the original bytes."
      },
      {
        "q": "Which curve is used here?",
        "a": "P-256. Browser Web Crypto supports this curve."
      },
      {
        "q": "Is the private key exported?",
        "a": "No. Temporary keys stay in memory."
      }
    ],
    "code": "const keys = await Lab.signingKeys();\nconst message = \"Alice pays Bob 10 demo coins\";\nconst signature = await Lab.sign(keys, message);\nconsole.log(\"Signature:\", Lab.hex(signature));\nconsole.log(\"Valid:\", await Lab.verify(keys, message, signature));\nconsole.log(\"Changed:\", await Lab.verify(keys, message + \"!\", signature));",
    "file": "experiment-2-4.mjs",
    "lang": "javascript"
  },
  {
    "id": "2.5",
    "module": 2,
    "title": "Angular Frontend",
    "tool": "dashboard",
    "mode": "Working browser model + Angular source",
    "context": "A dashboard displays blocks and allows a user to create a record.",
    "concept": "Angular components bind state to the view. The downloadable standalone component uses a service-like chain object; this website uses ordinary JavaScript to provide the same visual interaction.",
    "steps": [
      "Inspect dashboard",
      "Add a record",
      "Select a block",
      "Read its JSON"
    ],
    "challenge": "Change the input label in the supplied Angular component.",
    "quiz": [
      {
        "q": "What does data binding connect?",
        "options": [
          "Component state and view",
          "Two private keys",
          "Two mining pools"
        ],
        "answer": 0,
        "why": "Angular components bind state to the view. The downloadable standalone component uses a service-like chain object; this website uses ordinary JavaScript to provide the same visual interaction."
      },
      {
        "q": "Which file defines component behavior?",
        "options": [
          "Genesis block only",
          "TypeScript component",
          "MIT license"
        ],
        "answer": 1,
        "why": "Angular uses component classes."
      },
      {
        "q": "Does this website itself run Angular?",
        "options": [
          "Yes",
          "Only in faculty mode",
          "No"
        ],
        "answer": 2,
        "why": "The standalone Angular example is separate."
      },
      {
        "q": "How do students run Angular source?",
        "options": [
          "Install dependencies and start locally",
          "Open a wallet seed",
          "Mine ETH"
        ],
        "answer": 0,
        "why": "See the included Angular README."
      }
    ],
    "viva": [
      {
        "q": "What does data binding connect?",
        "a": "Component state and view. Angular components bind state to the view. The downloadable standalone component uses a service-like chain object; this website uses ordinary JavaScript to provide the same visual interaction."
      },
      {
        "q": "Which file defines component behavior?",
        "a": "TypeScript component. Angular uses component classes."
      },
      {
        "q": "Does this website itself run Angular?",
        "a": "No. The standalone Angular example is separate."
      },
      {
        "q": "How do students run Angular source?",
        "a": "Install dependencies and start locally. See the included Angular README."
      }
    ],
    "code": "const chain = Lab.newChain();\nLab.add(chain, \"Dashboard record\");\nconsole.log(chain.map(b => ({ index: b.index, data: b.data, hash: b.hash })));",
    "file": "experiment-2-5.mjs",
    "lang": "javascript"
  },
  {
    "id": "3.1",
    "module": 3,
    "title": "Introduction to Geth",
    "tool": "terminal",
    "mode": "Simulated Geth console",
    "context": "A developer queries an Ethereum execution client.",
    "concept": "Geth is an execution client. A console or JSON-RPC can expose local node information. This terminal only recognizes documented teaching commands; it is not a real process.",
    "steps": [
      "Enter help",
      "Check version",
      "Start dev mode",
      "Query chain state"
    ],
    "challenge": "Explain why a client is not the same as a wallet.",
    "quiz": [
      {
        "q": "What is Geth?",
        "options": [
          "Wallet recovery phrase",
          "Ethereum execution client",
          "Solidity language"
        ],
        "answer": 1,
        "why": "Geth is an execution client. A console or JSON-RPC can expose local node information. This terminal only recognizes documented teaching commands; it is not a real process."
      },
      {
        "q": "Does the mock console run a real Geth process?",
        "options": [
          "Yes",
          "Only offline",
          "No"
        ],
        "answer": 2,
        "why": "It implements a few teaching commands."
      },
      {
        "q": "What does eth.blockNumber represent?",
        "options": [
          "Chain height",
          "Private key",
          "Compiler ABI"
        ],
        "answer": 0,
        "why": "It is a block height."
      },
      {
        "q": "Which environment is suitable for local development?",
        "options": [
          "Unknown RPC",
          "Dev mode",
          "Mainnet funds"
        ],
        "answer": 1,
        "why": "Use isolated development environments."
      }
    ],
    "viva": [
      {
        "q": "What is Geth?",
        "a": "Ethereum execution client. Geth is an execution client. A console or JSON-RPC can expose local node information. This terminal only recognizes documented teaching commands; it is not a real process."
      },
      {
        "q": "Does the mock console run a real Geth process?",
        "a": "No. It implements a few teaching commands."
      },
      {
        "q": "What does eth.blockNumber represent?",
        "a": "Chain height. It is a block height."
      },
      {
        "q": "Which environment is suitable for local development?",
        "a": "Dev mode. Use isolated development environments."
      }
    ],
    "code": "# Actual local Geth (requires an installed Geth version)\ngeth version\ngeth --dev console\n# In the console: eth.blockNumber, eth.accounts, net.version\n# Exit with exit. Use isolated test data only.\n",
    "file": "experiment-3-1.txt",
    "lang": "text"
  },
  {
    "id": "3.2",
    "module": 3,
    "title": "Creation of Private Blockchain",
    "tool": "genesis",
    "mode": "Genesis configuration model",
    "context": "A classroom needs an isolated development environment.",
    "concept": "A genesis defines initial chain state and settings. Chain ID separates transaction signing domains. The builder exports an illustrative configuration, not a complete modern proof-of-stake network.",
    "steps": [
      "Set chain ID",
      "Set initial balance",
      "Generate preview",
      "Download JSON"
    ],
    "challenge": "Compare chain ID 1337 and 31337.",
    "quiz": [
      {
        "q": "What does genesis define?",
        "options": [
          "A student's password",
          "A mining pool website",
          "Initial chain state"
        ],
        "answer": 2,
        "why": "A genesis defines initial chain state and settings. Chain ID separates transaction signing domains. The builder exports an illustrative configuration, not a complete modern proof-of-stake network."
      },
      {
        "q": "Is the exported model a complete modern PoS genesis?",
        "options": [
          "No",
          "Yes",
          "Always"
        ],
        "answer": 0,
        "why": "Real private networks require more configuration."
      },
      {
        "q": "What is alloc used to describe?",
        "options": [
          "Browser theme",
          "Initial account balances",
          "Hash algorithm"
        ],
        "answer": 1,
        "why": "Genesis allocations set initial balances."
      },
      {
        "q": "Why use an isolated network?",
        "options": [
          "Increase price",
          "Expose keys",
          "Avoid real funds and public state"
        ],
        "answer": 2,
        "why": "It is for repeatable local testing."
      }
    ],
    "viva": [
      {
        "q": "What does genesis define?",
        "a": "Initial chain state. A genesis defines initial chain state and settings. Chain ID separates transaction signing domains. The builder exports an illustrative configuration, not a complete modern proof-of-stake network."
      },
      {
        "q": "Is the exported model a complete modern PoS genesis?",
        "a": "No. Real private networks require more configuration."
      },
      {
        "q": "What is alloc used to describe?",
        "a": "Initial account balances. Genesis allocations set initial balances."
      },
      {
        "q": "Why use an isolated network?",
        "a": "Avoid real funds and public state. It is for repeatable local testing."
      }
    ],
    "code": "# Modern private network: use execution + consensus clients.\n# See official Geth private networks via Kurtosis guide.\n# For one local dev node (not a multi-node network):\ngeth --dev console\n",
    "file": "experiment-3-2.txt",
    "lang": "text"
  },
  {
    "id": "3.3",
    "module": 3,
    "title": "Creation of Account (Geth)",
    "tool": "wallet",
    "mode": "Mock accounts",
    "context": "A developer needs accounts for local testing.",
    "concept": "An Ethereum address normally derives from a secp256k1 public key and Keccak-256. Here addresses are random mock identifiers only; no actual keys or recovery phrases are created.",
    "steps": [
      "Create demo account",
      "Select account",
      "Inspect balance",
      "Reset"
    ],
    "challenge": "Create two accounts and compare addresses.",
    "quiz": [
      {
        "q": "What should never be shared?",
        "options": [
          "Private key",
          "Public address",
          "Chain ID"
        ],
        "answer": 0,
        "why": "An Ethereum address normally derives from a secp256k1 public key and Keccak-256. Here addresses are random mock identifiers only; no actual keys or recovery phrases are created."
      },
      {
        "q": "Do mock addresses have spendable ETH?",
        "options": [
          "Only after export",
          "No",
          "Yes"
        ],
        "answer": 1,
        "why": "They are random labels."
      },
      {
        "q": "How does a real Ethereum address derive?",
        "options": [
          "From a username alone",
          "From SHA-256 of a password",
          "From public key using Keccak-256"
        ],
        "answer": 2,
        "why": "Ethereum uses a particular key/address format."
      },
      {
        "q": "Where should secrets stay?",
        "options": [
          "Under user control",
          "On the lab website",
          "In public chat"
        ],
        "answer": 0,
        "why": "Never share secrets."
      }
    ],
    "viva": [
      {
        "q": "What should never be shared?",
        "a": "Private key. An Ethereum address normally derives from a secp256k1 public key and Keccak-256. Here addresses are random mock identifiers only; no actual keys or recovery phrases are created."
      },
      {
        "q": "Do mock addresses have spendable ETH?",
        "a": "No. They are random labels."
      },
      {
        "q": "How does a real Ethereum address derive?",
        "a": "From public key using Keccak-256. Ethereum uses a particular key/address format."
      },
      {
        "q": "Where should secrets stay?",
        "a": "Under user control. Never share secrets."
      }
    ],
    "code": "# Mock wallet in this lab: create account, select account, switch network.\n# Actual Geth accounts: consult geth account --help for your version.\n# For MetaMask use a separate test-only wallet; never paste a recovery phrase here.\n# For local Ethereum development use Remix VM or a supported local node.\n",
    "file": "experiment-3-3.txt",
    "lang": "text"
  },
  {
    "id": "3.4",
    "module": 3,
    "title": "Mining using Geth",
    "tool": "historical",
    "mode": "Historical simulation",
    "context": "An older Ethereum lab demonstrates mining commands.",
    "concept": "Pre-Merge Ethereum used proof of work. Mainnet switched to proof of stake in September 2022. The simulated miner.start and miner.stop illustrate historical behavior, not current mainnet instructions.",
    "steps": [
      "Start historical miner",
      "Mine a sample block",
      "Stop",
      "Compare dev mode"
    ],
    "challenge": "Explain why current mainnet cannot be mined this way.",
    "quiz": [
      {
        "q": "Which mechanism secures Ethereum Mainnet after the Merge?",
        "options": [
          "Proof of burn",
          "Proof of stake",
          "Ethash mining"
        ],
        "answer": 1,
        "why": "Pre-Merge Ethereum used proof of work. Mainnet switched to proof of stake in September 2022. The simulated miner.start and miner.stop illustrate historical behavior, not current mainnet instructions."
      },
      {
        "q": "When was the Ethereum Merge?",
        "options": [
          "January 2009",
          "June 2015",
          "September 2022"
        ],
        "answer": 2,
        "why": "The switch ended mainnet PoW."
      },
      {
        "q": "What is miner.start here?",
        "options": [
          "Historical teaching command",
          "Modern mainnet instruction",
          "A Solidity getter"
        ],
        "answer": 0,
        "why": "This is a historical simulation."
      },
      {
        "q": "What is dev mode used for?",
        "options": [
          "Recovering passwords",
          "Local development",
          "Mining mainnet ETH"
        ],
        "answer": 1,
        "why": "See official Geth docs."
      }
    ],
    "viva": [
      {
        "q": "Which mechanism secures Ethereum Mainnet after the Merge?",
        "a": "Proof of stake. Pre-Merge Ethereum used proof of work. Mainnet switched to proof of stake in September 2022. The simulated miner.start and miner.stop illustrate historical behavior, not current mainnet instructions."
      },
      {
        "q": "When was the Ethereum Merge?",
        "a": "September 2022. The switch ended mainnet PoW."
      },
      {
        "q": "What is miner.start here?",
        "a": "Historical teaching command. This is a historical simulation."
      },
      {
        "q": "What is dev mode used for?",
        "a": "Local development. See official Geth docs."
      }
    ],
    "code": "# Historical pre-Merge console commands (not modern mainnet commands):\n# miner.start(1)\n# miner.stop()\n# Current local development alternative: geth --dev console\n",
    "file": "experiment-3-4.txt",
    "lang": "text"
  },
  {
    "id": "4.1",
    "module": 4,
    "title": "Introduction to MetaMask",
    "tool": "wallet",
    "mode": "Mock wallet",
    "context": "A student needs to understand how a wallet presents accounts and networks.",
    "concept": "A wallet manages signing keys and lets a user approve transactions. This lab uses mock accounts only and never connects to a browser wallet. A real wallet stores sensitive recovery information.",
    "steps": [
      "Inspect the demo account",
      "Switch mock network",
      "Create account",
      "Review test balance"
    ],
    "challenge": "Explain why a wallet balance depends on the selected network.",
    "quiz": [
      {
        "q": "What does a wallet manage?",
        "options": [
          "All copies of the chain",
          "The Solidity compiler",
          "Signing keys and approvals"
        ],
        "answer": 2,
        "why": "A wallet manages signing keys and lets a user approve transactions. This lab uses mock accounts only and never connects to a browser wallet. A real wallet stores sensitive recovery information."
      },
      {
        "q": "What do mock networks change?",
        "options": [
          "Displayed classroom balances",
          "A real wallet",
          "Public chain history"
        ],
        "answer": 0,
        "why": "Nothing is connected to a live network."
      },
      {
        "q": "What should a user review before signing?",
        "options": [
          "Nothing",
          "Transaction details",
          "Only button color"
        ],
        "answer": 1,
        "why": "Real wallet approvals matter."
      },
      {
        "q": "Does the lab ask for seed phrases?",
        "options": [
          "Yes",
          "Only once",
          "No"
        ],
        "answer": 2,
        "why": "No secrets are required."
      }
    ],
    "viva": [
      {
        "q": "What does a wallet manage?",
        "a": "Signing keys and approvals. A wallet manages signing keys and lets a user approve transactions. This lab uses mock accounts only and never connects to a browser wallet. A real wallet stores sensitive recovery information."
      },
      {
        "q": "What do mock networks change?",
        "a": "Displayed classroom balances. Nothing is connected to a live network."
      },
      {
        "q": "What should a user review before signing?",
        "a": "Transaction details. Real wallet approvals matter."
      },
      {
        "q": "Does the lab ask for seed phrases?",
        "a": "No. No secrets are required."
      }
    ],
    "code": "# Mock wallet in this lab: create account, select account, switch network.\n# Actual Geth accounts: consult geth account --help for your version.\n# For MetaMask use a separate test-only wallet; never paste a recovery phrase here.\n# For local Ethereum development use Remix VM or a supported local node.\n",
    "file": "experiment-4-1.txt",
    "lang": "text"
  },
  {
    "id": "4.2",
    "module": 4,
    "title": "Creation of Account using MetaMask",
    "tool": "wallet",
    "mode": "Mock wallet",
    "context": "A student practices creating another wallet account without exposing credentials.",
    "concept": "A real wallet derives accounts from key material. This interface creates random classroom labels instead and does not display any seed phrase or private key.",
    "steps": [
      "Create an account",
      "Name it",
      "Select it",
      "Switch network"
    ],
    "challenge": "Create three accounts and identify the selected account.",
    "quiz": [
      {
        "q": "Should a recovery phrase be entered in this lab?",
        "options": [
          "No",
          "Yes for every transaction",
          "Only when mining"
        ],
        "answer": 0,
        "why": "A real wallet derives accounts from key material. This interface creates random classroom labels instead and does not display any seed phrase or private key."
      },
      {
        "q": "Is a mock address a real key pair?",
        "options": [
          "Always",
          "No",
          "Yes"
        ],
        "answer": 1,
        "why": "Mock addresses are not derived from real keys."
      },
      {
        "q": "Can two accounts have distinct balances?",
        "options": [
          "No",
          "Only on mainnet",
          "Yes"
        ],
        "answer": 2,
        "why": "Accounts track separate balances."
      },
      {
        "q": "What identifies an account publicly?",
        "options": [
          "Address",
          "Recovery phrase",
          "Private key"
        ],
        "answer": 0,
        "why": "Addresses are shareable identifiers."
      }
    ],
    "viva": [
      {
        "q": "Should a recovery phrase be entered in this lab?",
        "a": "No. A real wallet derives accounts from key material. This interface creates random classroom labels instead and does not display any seed phrase or private key."
      },
      {
        "q": "Is a mock address a real key pair?",
        "a": "No. Mock addresses are not derived from real keys."
      },
      {
        "q": "Can two accounts have distinct balances?",
        "a": "Yes. Accounts track separate balances."
      },
      {
        "q": "What identifies an account publicly?",
        "a": "Address. Addresses are shareable identifiers."
      }
    ],
    "code": "# Mock wallet in this lab: create account, select account, switch network.\n# Actual Geth accounts: consult geth account --help for your version.\n# For MetaMask use a separate test-only wallet; never paste a recovery phrase here.\n# For local Ethereum development use Remix VM or a supported local node.\n",
    "file": "experiment-4-2.txt",
    "lang": "text"
  },
  {
    "id": "4.3",
    "module": 4,
    "title": "Introduction to Remix Ethereum",
    "tool": "contract",
    "mode": "Guided deployment model",
    "context": "A student opens an IDE to edit, compile and deploy a contract.",
    "concept": "Remix contains a file editor, Solidity compiler and deployment panel. This lab models that workflow, with a separate link to actual Remix VM for real compilation and execution.",
    "steps": [
      "Inspect source",
      "Review expected interface",
      "Deploy a model",
      "Call a function"
    ],
    "challenge": "Open real Remix VM and compare the deployment panel.",
    "quiz": [
      {
        "q": "What does the compiler produce?",
        "options": [
          "A Bitcoin block",
          "Bytecode and ABI",
          "A seed phrase"
        ],
        "answer": 1,
        "why": "Remix contains a file editor, Solidity compiler and deployment panel. This lab models that workflow, with a separate link to actual Remix VM for real compilation and execution."
      },
      {
        "q": "Which Remix environment avoids real funds?",
        "options": [
          "Ethereum Mainnet",
          "Unknown wallet",
          "Remix VM"
        ],
        "answer": 2,
        "why": "Remix VM is a browser test chain."
      },
      {
        "q": "Does the built-in review compile source?",
        "options": [
          "No",
          "Yes",
          "Only arrays"
        ],
        "answer": 0,
        "why": "Use actual Remix compiler for that."
      },
      {
        "q": "Where do deployed functions appear in Remix?",
        "options": [
          "Mining pool",
          "Deploy & Run panel",
          "Browser history"
        ],
        "answer": 1,
        "why": "The deployed contracts section exposes calls."
      }
    ],
    "viva": [
      {
        "q": "What does the compiler produce?",
        "a": "Bytecode and ABI. Remix contains a file editor, Solidity compiler and deployment panel. This lab models that workflow, with a separate link to actual Remix VM for real compilation and execution."
      },
      {
        "q": "Which Remix environment avoids real funds?",
        "a": "Remix VM. Remix VM is a browser test chain."
      },
      {
        "q": "Does the built-in review compile source?",
        "a": "No. Use actual Remix compiler for that."
      },
      {
        "q": "Where do deployed functions appear in Remix?",
        "a": "Deploy & Run panel. The deployed contracts section exposes calls."
      }
    ],
    "code": "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\ncontract HelloWorld {\n    string private message = \"Hello World\";\n    function setMessage(string memory value) public { message = value; }\n    function getMessage() public view returns (string memory) { return message; }\n}\n",
    "file": "experiment-4-3.sol",
    "lang": "solidity"
  },
  {
    "id": "4.4",
    "module": 4,
    "title": "Solidity Structure, Compilation and Deployment",
    "tool": "contract",
    "mode": "Guided deployment model",
    "context": "A student writes the first contract and needs to understand the path from source to state.",
    "concept": "A pragma constrains compiler versions; contract state and functions define behavior. Actual compilation produces bytecode and ABI. This built-in simulator does not compile or interpret edited source.",
    "steps": [
      "Read pragma",
      "Review expected interface",
      "Deploy model",
      "Observe state"
    ],
    "challenge": "Change the message in real Remix and compile again.",
    "quiz": [
      {
        "q": "What describes a contract's callable interface?",
        "options": [
          "Nonce alone",
          "Wallet nickname",
          "ABI"
        ],
        "answer": 2,
        "why": "A pragma constrains compiler versions; contract state and functions define behavior. Actual compilation produces bytecode and ABI. This built-in simulator does not compile or interpret edited source."
      },
      {
        "q": "What does pragma specify?",
        "options": [
          "Compiler version constraint",
          "Network balance",
          "Wallet name"
        ],
        "answer": 0,
        "why": "It constrains supported compiler versions."
      },
      {
        "q": "What runs bytecode in Ethereum?",
        "options": [
          "Angular",
          "EVM",
          "SHA alone"
        ],
        "answer": 1,
        "why": "The EVM executes contract instructions."
      },
      {
        "q": "Does editing the model source change built-in semantics?",
        "options": [
          "Yes",
          "Always",
          "No"
        ],
        "answer": 2,
        "why": "Real edited source must run in Remix."
      }
    ],
    "viva": [
      {
        "q": "What describes a contract's callable interface?",
        "a": "ABI. A pragma constrains compiler versions; contract state and functions define behavior. Actual compilation produces bytecode and ABI. This built-in simulator does not compile or interpret edited source."
      },
      {
        "q": "What does pragma specify?",
        "a": "Compiler version constraint. It constrains supported compiler versions."
      },
      {
        "q": "What runs bytecode in Ethereum?",
        "a": "EVM. The EVM executes contract instructions."
      },
      {
        "q": "Does editing the model source change built-in semantics?",
        "a": "No. Real edited source must run in Remix."
      }
    ],
    "code": "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\ncontract HelloWorld {\n    string private message = \"Hello World\";\n    function setMessage(string memory value) public { message = value; }\n    function getMessage() public view returns (string memory) { return message; }\n}\n",
    "file": "experiment-4-4.sol",
    "lang": "solidity"
  },
  {
    "id": "4.5",
    "module": 4,
    "title": "Hello World Smart Contract",
    "tool": "hello",
    "mode": "State simulation",
    "context": "A greeting message should be stored and retrieved on a test chain.",
    "concept": "A string state variable persists between transactions. A view function reads state without changing it. A setter changes state when executed in a transaction.",
    "steps": [
      "Deploy",
      "Read greeting",
      "Set new greeting",
      "Read again"
    ],
    "challenge": "Store a message containing spaces.",
    "quiz": [
      {
        "q": "Which function reads without changing state?",
        "options": [
          "getMessage",
          "setMessage",
          "constructor every time"
        ],
        "answer": 0,
        "why": "A string state variable persists between transactions. A view function reads state without changing it. A setter changes state when executed in a transaction."
      },
      {
        "q": "What is the initial greeting?",
        "options": [
          "42",
          "Hello World",
          "Empty always"
        ],
        "answer": 1,
        "why": "The provided contract initializes a string."
      },
      {
        "q": "Does getMessage write storage?",
        "options": [
          "Yes",
          "Always",
          "No"
        ],
        "answer": 2,
        "why": "It is a view function."
      },
      {
        "q": "What does setMessage accept?",
        "options": [
          "String",
          "Private key",
          "Array index only"
        ],
        "answer": 0,
        "why": "It takes a message string."
      }
    ],
    "viva": [
      {
        "q": "Which function reads without changing state?",
        "a": "getMessage. A string state variable persists between transactions. A view function reads state without changing it. A setter changes state when executed in a transaction."
      },
      {
        "q": "What is the initial greeting?",
        "a": "Hello World. The provided contract initializes a string."
      },
      {
        "q": "Does getMessage write storage?",
        "a": "No. It is a view function."
      },
      {
        "q": "What does setMessage accept?",
        "a": "String. It takes a message string."
      }
    ],
    "code": "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\ncontract HelloWorld {\n    string private message = \"Hello World\";\n    function setMessage(string memory value) public { message = value; }\n    function getMessage() public view returns (string memory) { return message; }\n}\n",
    "file": "experiment-4-5.sol",
    "lang": "solidity"
  },
  {
    "id": "4.6",
    "module": 4,
    "title": "Setter and Getter Functions",
    "tool": "setter",
    "mode": "State simulation",
    "context": "A contract stores a numerical classroom counter.",
    "concept": "A uint256 can hold non-negative integers up to 2^256-1. A setter validates input and writes storage; a view getter returns current state.",
    "steps": [
      "Deploy",
      "Get value",
      "Set 42",
      "Get again"
    ],
    "challenge": "Try a negative integer and explain the rejection.",
    "quiz": [
      {
        "q": "What does a setter do?",
        "options": [
          "Changes compiler version",
          "Changes storage",
          "Only reads state"
        ],
        "answer": 1,
        "why": "A uint256 can hold non-negative integers up to 2^256-1. A setter validates input and writes storage; a view getter returns current state."
      },
      {
        "q": "Is -1 valid uint256?",
        "options": [
          "Yes",
          "Only after deploy",
          "No"
        ],
        "answer": 2,
        "why": "Unsigned integers cannot be negative."
      },
      {
        "q": "What is the initial value?",
        "options": [
          "0",
          "42",
          "-1"
        ],
        "answer": 0,
        "why": "Uninitialized uint256 is zero."
      },
      {
        "q": "Which function returns stored value?",
        "options": [
          "push",
          "getValue",
          "setValue"
        ],
        "answer": 1,
        "why": "The getter reads state."
      }
    ],
    "viva": [
      {
        "q": "What does a setter do?",
        "a": "Changes storage. A uint256 can hold non-negative integers up to 2^256-1. A setter validates input and writes storage; a view getter returns current state."
      },
      {
        "q": "Is -1 valid uint256?",
        "a": "No. Unsigned integers cannot be negative."
      },
      {
        "q": "What is the initial value?",
        "a": "0. Uninitialized uint256 is zero."
      },
      {
        "q": "Which function returns stored value?",
        "a": "getValue. The getter reads state."
      }
    ],
    "code": "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\ncontract ValueStore {\n    uint256 private value;\n    function setValue(uint256 newValue) public { value = newValue; }\n    function getValue() public view returns (uint256) { return value; }\n}\n",
    "file": "experiment-4-6.sol",
    "lang": "solidity"
  },
  {
    "id": "4.7",
    "module": 4,
    "title": "Integer Array and Length",
    "tool": "array",
    "mode": "State simulation",
    "context": "A contract stores a growing collection of integer readings.",
    "concept": "A dynamic uint256 array grows with push. The length is the number of elements, not the last index. Read-only access does not modify it.",
    "steps": [
      "Deploy",
      "Add 10",
      "Add 20",
      "Read length"
    ],
    "challenge": "Add three values and compare length and last index.",
    "quiz": [
      {
        "q": "What is the length of [10,20,30]?",
        "options": [
          "2",
          "30",
          "3"
        ],
        "answer": 2,
        "why": "A dynamic uint256 array grows with push. The length is the number of elements, not the last index. Read-only access does not modify it."
      },
      {
        "q": "What grows an array?",
        "options": [
          "push",
          "length",
          "get"
        ],
        "answer": 0,
        "why": "push appends."
      },
      {
        "q": "What is the last index of three items?",
        "options": [
          "1",
          "2",
          "3"
        ],
        "answer": 1,
        "why": "Indexes start at zero."
      },
      {
        "q": "Can length be read without mutation?",
        "options": [
          "No",
          "Only after mining",
          "Yes"
        ],
        "answer": 2,
        "why": "The view function reads length."
      }
    ],
    "viva": [
      {
        "q": "What is the length of [10,20,30]?",
        "a": "3. A dynamic uint256 array grows with push. The length is the number of elements, not the last index. Read-only access does not modify it."
      },
      {
        "q": "What grows an array?",
        "a": "push. push appends."
      },
      {
        "q": "What is the last index of three items?",
        "a": "2. Indexes start at zero."
      },
      {
        "q": "Can length be read without mutation?",
        "a": "Yes. The view function reads length."
      }
    ],
    "code": "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\ncontract IntegerArray {\n    uint256[] private values;\n    function pushValue(uint256 value) public { values.push(value); }\n    function getLength() public view returns (uint256) { return values.length; }\n    function getAt(uint256 index) public view returns (uint256) { return values[index]; }\n    function getAll() public view returns (uint256[] memory) { return values; }\n}\n",
    "file": "experiment-4-7.sol",
    "lang": "solidity"
  },
  {
    "id": "4.8",
    "module": 4,
    "title": "Array Elements and Positions",
    "tool": "array",
    "mode": "State simulation",
    "context": "A contract returns individual readings by position.",
    "concept": "Solidity arrays are zero-indexed. A valid index is between zero and length minus one. Out-of-bounds access reverts in actual Solidity.",
    "steps": [
      "Deploy",
      "Append values",
      "Get index 0",
      "Try an invalid index"
    ],
    "challenge": "Explain the result of accessing index equal to length.",
    "quiz": [
      {
        "q": "What is the first array index?",
        "options": [
          "0",
          "1",
          "-1"
        ],
        "answer": 0,
        "why": "Solidity arrays are zero-indexed. A valid index is between zero and length minus one. Out-of-bounds access reverts in actual Solidity."
      },
      {
        "q": "What happens for index equal to length?",
        "options": [
          "Last element",
          "Out-of-bounds rejection",
          "First element"
        ],
        "answer": 1,
        "why": "Valid indexes end at length minus one."
      },
      {
        "q": "What does getAt return?",
        "options": [
          "Array length always",
          "Private key",
          "Element at index"
        ],
        "answer": 2,
        "why": "It reads a selected entry."
      },
      {
        "q": "What is length of empty array?",
        "options": [
          "0",
          "1",
          "-1"
        ],
        "answer": 0,
        "why": "No values have been stored."
      }
    ],
    "viva": [
      {
        "q": "What is the first array index?",
        "a": "0. Solidity arrays are zero-indexed. A valid index is between zero and length minus one. Out-of-bounds access reverts in actual Solidity."
      },
      {
        "q": "What happens for index equal to length?",
        "a": "Out-of-bounds rejection. Valid indexes end at length minus one."
      },
      {
        "q": "What does getAt return?",
        "a": "Element at index. It reads a selected entry."
      },
      {
        "q": "What is length of empty array?",
        "a": "0. No values have been stored."
      }
    ],
    "code": "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\ncontract IntegerArray {\n    uint256[] private values;\n    function pushValue(uint256 value) public { values.push(value); }\n    function getLength() public view returns (uint256) { return values.length; }\n    function getAt(uint256 index) public view returns (uint256) { return values[index]; }\n    function getAll() public view returns (uint256[] memory) { return values; }\n}\n",
    "file": "experiment-4-8.sol",
    "lang": "solidity"
  },
  {
    "id": "5.1",
    "module": 5,
    "title": "Creation of Account using Ganache",
    "tool": "wallet",
    "mode": "Mock local accounts",
    "context": "A developer needs prefunded accounts for local contract tests.",
    "concept": "Ganache historically supplied local test accounts. It is a legacy tool; Hardhat Network is a modern alternative. These balances and addresses are simulated and have no monetary value.",
    "steps": [
      "Create demo account",
      "Switch accounts",
      "Inspect mock balance",
      "Reset"
    ],
    "challenge": "Compare a local account and a public account conceptually.",
    "quiz": [
      {
        "q": "Are these test balances real money?",
        "options": [
          "Only after refresh",
          "No",
          "Yes"
        ],
        "answer": 1,
        "why": "Ganache historically supplied local test accounts. It is a legacy tool; Hardhat Network is a modern alternative. These balances and addresses are simulated and have no monetary value."
      },
      {
        "q": "What is Ganache primarily used for?",
        "options": [
          "Public mining",
          "RSA encryption",
          "Local Ethereum testing"
        ],
        "answer": 2,
        "why": "It historically provided local accounts."
      },
      {
        "q": "Is Ganache actively developed by Consensys?",
        "options": [
          "No",
          "Yes",
          "Only for Bitcoin"
        ],
        "answer": 0,
        "why": "It is a legacy tool."
      },
      {
        "q": "What modern alternative is mentioned?",
        "options": [
          "Geth mainnet mining",
          "Hardhat Network",
          "Excel"
        ],
        "answer": 1,
        "why": "Hardhat supports local tests."
      }
    ],
    "viva": [
      {
        "q": "Are these test balances real money?",
        "a": "No. Ganache historically supplied local test accounts. It is a legacy tool; Hardhat Network is a modern alternative. These balances and addresses are simulated and have no monetary value."
      },
      {
        "q": "What is Ganache primarily used for?",
        "a": "Local Ethereum testing. It historically provided local accounts."
      },
      {
        "q": "Is Ganache actively developed by Consensys?",
        "a": "No. It is a legacy tool."
      },
      {
        "q": "What modern alternative is mentioned?",
        "a": "Hardhat Network. Hardhat supports local tests."
      }
    ],
    "code": "# Mock wallet in this lab: create account, select account, switch network.\n# Actual Geth accounts: consult geth account --help for your version.\n# For MetaMask use a separate test-only wallet; never paste a recovery phrase here.\n# For local Ethereum development use Remix VM or a supported local node.\n",
    "file": "experiment-5-1.txt",
    "lang": "text"
  },
  {
    "id": "5.2",
    "module": 5,
    "title": "Ganache Compilation and Deployment",
    "tool": "contract",
    "mode": "Guided deployment model",
    "context": "A student deploys to a local development chain rather than a public network.",
    "concept": "The compiler and local node have different jobs: compile produces artifacts, deployment sends a transaction. The model uses no actual RPC endpoint. For a real run use Remix VM or an installed local network.",
    "steps": [
      "Inspect source",
      "Review interface",
      "Deploy model",
      "Call function"
    ],
    "challenge": "Identify which task belongs to the compiler and which to the node.",
    "quiz": [
      {
        "q": "What happens when a contract is deployed?",
        "options": [
          "A source file alone becomes a wallet",
          "A password is published",
          "A creation transaction initializes state"
        ],
        "answer": 2,
        "why": "The compiler and local node have different jobs: compile produces artifacts, deployment sends a transaction. The model uses no actual RPC endpoint. For a real run use Remix VM or an installed local network."
      },
      {
        "q": "What is an RPC endpoint?",
        "options": [
          "Interface for node requests",
          "A seed phrase",
          "A compiler pragma"
        ],
        "answer": 0,
        "why": "It exposes calls to a node."
      },
      {
        "q": "Which tool produces bytecode?",
        "options": [
          "Mining pool",
          "Solidity compiler",
          "Mock account list"
        ],
        "answer": 1,
        "why": "Compilation is separate from deployment."
      },
      {
        "q": "Is the built-in model connected to RPC?",
        "options": [
          "Yes",
          "Only in faculty mode",
          "No"
        ],
        "answer": 2,
        "why": "It runs locally in the browser."
      }
    ],
    "viva": [
      {
        "q": "What happens when a contract is deployed?",
        "a": "A creation transaction initializes state. The compiler and local node have different jobs: compile produces artifacts, deployment sends a transaction. The model uses no actual RPC endpoint. For a real run use Remix VM or an installed local network."
      },
      {
        "q": "What is an RPC endpoint?",
        "a": "Interface for node requests. It exposes calls to a node."
      },
      {
        "q": "Which tool produces bytecode?",
        "a": "Solidity compiler. Compilation is separate from deployment."
      },
      {
        "q": "Is the built-in model connected to RPC?",
        "a": "No. It runs locally in the browser."
      }
    ],
    "code": "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\ncontract HelloWorld {\n    string private message = \"Hello World\";\n    function setMessage(string memory value) public { message = value; }\n    function getMessage() public view returns (string memory) { return message; }\n}\n",
    "file": "experiment-5-2.sol",
    "lang": "solidity"
  },
  {
    "id": "5.3",
    "module": 5,
    "title": "Hello World using Ganache",
    "tool": "hello",
    "mode": "State simulation",
    "context": "The same greeting contract is tested against a local development network.",
    "concept": "Local development networks allow repeatable tests without real funds. The simulator resets contract state on redeploy and distinguishes read calls from writes.",
    "steps": [
      "Deploy",
      "Get message",
      "Set a new message",
      "Reset and redeploy"
    ],
    "challenge": "Verify that redeployment initializes the original greeting.",
    "quiz": [
      {
        "q": "Why use a local test chain?",
        "options": [
          "Repeatable testing without real funds",
          "To buy cryptocurrency",
          "To bypass Solidity syntax"
        ],
        "answer": 0,
        "why": "Local development networks allow repeatable tests without real funds. The simulator resets contract state on redeploy and distinguishes read calls from writes."
      },
      {
        "q": "What is the benefit of test redeployment?",
        "options": [
          "Recover real seed",
          "Fresh contract state",
          "Guaranteed profit"
        ],
        "answer": 1,
        "why": "New deployment initializes storage."
      },
      {
        "q": "Which operation is a write?",
        "options": [
          "getMessage",
          "Reading ABI",
          "setMessage"
        ],
        "answer": 2,
        "why": "Setter mutates state."
      },
      {
        "q": "What is the default message after redeploy?",
        "options": [
          "Hello World",
          "Previous message",
          "Empty always"
        ],
        "answer": 0,
        "why": "Constructor/state initializer runs for each deployment."
      }
    ],
    "viva": [
      {
        "q": "Why use a local test chain?",
        "a": "Repeatable testing without real funds. Local development networks allow repeatable tests without real funds. The simulator resets contract state on redeploy and distinguishes read calls from writes."
      },
      {
        "q": "What is the benefit of test redeployment?",
        "a": "Fresh contract state. New deployment initializes storage."
      },
      {
        "q": "Which operation is a write?",
        "a": "setMessage. Setter mutates state."
      },
      {
        "q": "What is the default message after redeploy?",
        "a": "Hello World. Constructor/state initializer runs for each deployment."
      }
    ],
    "code": "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\ncontract HelloWorld {\n    string private message = \"Hello World\";\n    function setMessage(string memory value) public { message = value; }\n    function getMessage() public view returns (string memory) { return message; }\n}\n",
    "file": "experiment-5-3.sol",
    "lang": "solidity"
  },
  {
    "id": "X1",
    "module": 6,
    "title": "SHA-256 Hash Generator",
    "tool": "hash",
    "mode": "Actual SHA-256",
    "context": "Two similar certificates produce different digital fingerprints.",
    "concept": "SHA-256 always outputs 256 bits. The avalanche effect means a tiny input change tends to alter many output bits. It is not encryption.",
    "steps": [
      "Enter text A",
      "Enter text B",
      "Compare digests",
      "Inspect changed bits"
    ],
    "challenge": "Compare a and A.",
    "quiz": [
      {
        "q": "Is SHA-256 reversible encryption?",
        "options": [
          "Only with a nonce",
          "No",
          "Yes"
        ],
        "answer": 1,
        "why": "SHA-256 always outputs 256 bits. The avalanche effect means a tiny input change tends to alter many output bits. It is not encryption."
      }
    ],
    "viva": [
      {
        "q": "Is SHA-256 reversible encryption?",
        "a": "No. SHA-256 always outputs 256 bits. The avalanche effect means a tiny input change tends to alter many output bits. It is not encryption."
      }
    ],
    "code": "console.log(Lab.sha256(\"hello\"));\nconsole.log(Lab.sha256(\"Hello\"));",
    "file": "experiment-X1.mjs",
    "lang": "javascript"
  },
  {
    "id": "X2",
    "module": 6,
    "title": "RSA Cryptography",
    "tool": "rsa",
    "mode": "Actual toy modular arithmetic",
    "context": "A message is encrypted for a recipient.",
    "concept": "Textbook RSA uses public exponent e and private exponent d with modulus n. Here p=61, q=53, e=17, d=2753, n=3233. It is deliberately insecure without padding and must never protect real data.",
    "steps": [
      "Enter integer",
      "Encrypt",
      "Decrypt",
      "Compare"
    ],
    "challenge": "Try 65 and 123.",
    "quiz": [
      {
        "q": "Which exponent decrypts in this toy?",
        "options": [
          "e only",
          "n",
          "d"
        ],
        "answer": 2,
        "why": "Textbook RSA uses public exponent e and private exponent d with modulus n. Here p=61, q=53, e=17, d=2753, n=3233. It is deliberately insecure without padding and must never protect real data."
      }
    ],
    "viva": [
      {
        "q": "Which exponent decrypts in this toy?",
        "a": "d. Textbook RSA uses public exponent e and private exponent d with modulus n. Here p=61, q=53, e=17, d=2753, n=3233. It is deliberately insecure without padding and must never protect real data."
      }
    ],
    "code": "const n = 3233n, e = 17n, d = 2753n;\nconst ciphertext = Lab.modpow(65n, e, n);\nconsole.log(\"Ciphertext:\", ciphertext);\nconsole.log(\"Recovered:\", Lab.modpow(ciphertext, d, n));",
    "file": "experiment-X2.mjs",
    "lang": "javascript"
  },
  {
    "id": "X3",
    "module": 6,
    "title": "Digital Signature",
    "tool": "sign",
    "mode": "Actual Web Crypto",
    "context": "A signed document must be verified.",
    "concept": "A signature binds message bytes to a key; it does not hide content. P-256 is used here, not secp256k1.",
    "steps": [
      "Generate key",
      "Sign",
      "Verify",
      "Tamper"
    ],
    "challenge": "Change one character.",
    "quiz": [
      {
        "q": "Does a signature encrypt the message?",
        "options": [
          "No",
          "Yes",
          "Always"
        ],
        "answer": 0,
        "why": "A signature binds message bytes to a key; it does not hide content. P-256 is used here, not secp256k1."
      }
    ],
    "viva": [
      {
        "q": "Does a signature encrypt the message?",
        "a": "No. A signature binds message bytes to a key; it does not hide content. P-256 is used here, not secp256k1."
      }
    ],
    "code": "const keys = await Lab.signingKeys();\nconst message = \"Alice pays Bob 10 demo coins\";\nconst signature = await Lab.sign(keys, message);\nconsole.log(\"Signature:\", Lab.hex(signature));\nconsole.log(\"Valid:\", await Lab.verify(keys, message, signature));\nconsole.log(\"Changed:\", await Lab.verify(keys, message + \"!\", signature));",
    "file": "experiment-X3.mjs",
    "lang": "javascript"
  },
  {
    "id": "X4",
    "module": 6,
    "title": "Merkle Tree",
    "tool": "merkle",
    "mode": "Actual SHA-256",
    "context": "A verifier checks inclusion of a record.",
    "concept": "Leaves are hashes; parent hashes concatenate child hex strings in this educational encoding. An odd final leaf is duplicated. A proof supplies sibling hashes and directions.",
    "steps": [
      "Enter records",
      "Build",
      "Choose leaf",
      "Verify proof"
    ],
    "challenge": "Change the selected record before verification.",
    "quiz": [
      {
        "q": "What is at the top of a Merkle tree?",
        "options": [
          "Nonce only",
          "Root hash",
          "Private key"
        ],
        "answer": 1,
        "why": "Leaves are hashes; parent hashes concatenate child hex strings in this educational encoding. An odd final leaf is duplicated. A proof supplies sibling hashes and directions."
      }
    ],
    "viva": [
      {
        "q": "What is at the top of a Merkle tree?",
        "a": "Root hash. Leaves are hashes; parent hashes concatenate child hex strings in this educational encoding. An odd final leaf is duplicated. A proof supplies sibling hashes and directions."
      }
    ],
    "code": "const layers = Lab.merkle([\"A\", \"B\", \"C\", \"D\"]);\nconst proof = Lab.proof(layers, 1);\nconsole.log(\"Root:\", layers.at(-1)[0]);\nconsole.log(\"Valid:\", Lab.verifyProof(\"B\", proof, layers.at(-1)[0]));",
    "file": "experiment-X4.mjs",
    "lang": "javascript"
  },
  {
    "id": "X5",
    "module": 6,
    "title": "Bitcoin Script",
    "tool": "script",
    "mode": "Restricted stack model",
    "context": "A simple stack checks an arithmetic condition.",
    "concept": "Bitcoin Script is stack-based. This model supports integers, OP_DUP, OP_ADD, OP_EQUAL and OP_EQUALVERIFY only; it is not a Bitcoin interpreter.",
    "steps": [
      "Enter script",
      "Execute",
      "Inspect stack after each opcode",
      "Try unequal values"
    ],
    "challenge": "Run 2 3 OP_ADD 5 OP_EQUAL.",
    "quiz": [
      {
        "q": "Where are operands held?",
        "options": [
          "Wallet seed",
          "Mining pool",
          "Stack"
        ],
        "answer": 2,
        "why": "Bitcoin Script is stack-based. This model supports integers, OP_DUP, OP_ADD, OP_EQUAL and OP_EQUALVERIFY only; it is not a Bitcoin interpreter."
      }
    ],
    "viva": [
      {
        "q": "Where are operands held?",
        "a": "Stack. Bitcoin Script is stack-based. This model supports integers, OP_DUP, OP_ADD, OP_EQUAL and OP_EQUALVERIFY only; it is not a Bitcoin interpreter."
      }
    ],
    "code": "console.log(Lab.script(\"2 3 OP_ADD 5 OP_EQUAL\"));",
    "file": "experiment-X5.mjs",
    "lang": "javascript"
  },
  {
    "id": "X6",
    "module": 6,
    "title": "Double Spending",
    "tool": "coins",
    "mode": "Ledger simulation",
    "context": "Alice attempts two payments from the same funds.",
    "concept": "A ledger must prevent confirmed or pending overspending. A real Bitcoin network uses UTXOs and consensus rather than this balance model.",
    "steps": [
      "Queue 80",
      "Try another 30",
      "Observe rejection",
      "Confirm"
    ],
    "challenge": "Try sending the exact remaining balance.",
    "quiz": [
      {
        "q": "Why reserve pending spends?",
        "options": [
          "Prevent overspending",
          "Increase supply",
          "Hide sender"
        ],
        "answer": 0,
        "why": "A ledger must prevent confirmed or pending overspending. A real Bitcoin network uses UTXOs and consensus rather than this balance model."
      }
    ],
    "viva": [
      {
        "q": "Why reserve pending spends?",
        "a": "Prevent overspending. A ledger must prevent confirmed or pending overspending. A real Bitcoin network uses UTXOs and consensus rather than this balance model."
      }
    ],
    "code": "const l = Lab.ledger();\nLab.submit(l, \"Alice\", \"Bob\", 20);\nconsole.log(\"Pending:\", l.pending);\nLab.settle(l);\nconsole.log(\"Balances:\", l.balances);",
    "file": "experiment-X6.mjs",
    "lang": "javascript"
  },
  {
    "id": "X7",
    "module": 6,
    "title": "Proof of Stake",
    "tool": "stake",
    "mode": "Simplified weighted draw",
    "context": "Validators have different classroom stakes.",
    "concept": "The model draws proportionally to stake; actual PoS includes attestations, penalties and protocol-specific rules.",
    "steps": [
      "Set stakes",
      "Draw",
      "Repeat",
      "Compare counts"
    ],
    "challenge": "Set one stake to zero.",
    "quiz": [
      {
        "q": "What increases selection probability here?",
        "options": [
          "Hash output size",
          "Relative stake",
          "Nonce length"
        ],
        "answer": 1,
        "why": "The model draws proportionally to stake; actual PoS includes attestations, penalties and protocol-specific rules."
      }
    ],
    "viva": [
      {
        "q": "What increases selection probability here?",
        "a": "Relative stake. The model draws proportionally to stake; actual PoS includes attestations, penalties and protocol-specific rules."
      }
    ],
    "code": "",
    "file": "",
    "lang": "none"
  },
  {
    "id": "X8",
    "module": 6,
    "title": "Proof of Burn",
    "tool": "burn",
    "mode": "Supply simulation",
    "context": "A participant deliberately destroys demo tokens.",
    "concept": "Burning removes tokens from usable supply. Some proposed consensus schemes use burns as evidence of commitment; this is not a full consensus algorithm.",
    "steps": [
      "Inspect supply",
      "Enter burn",
      "Apply",
      "Compare"
    ],
    "challenge": "Attempt to burn more than the balance.",
    "quiz": [
      {
        "q": "What decreases when tokens are burned?",
        "options": [
          "Hash length",
          "Block index",
          "Circulating supply"
        ],
        "answer": 2,
        "why": "Burning removes tokens from usable supply. Some proposed consensus schemes use burns as evidence of commitment; this is not a full consensus algorithm."
      }
    ],
    "viva": [
      {
        "q": "What decreases when tokens are burned?",
        "a": "Circulating supply. Burning removes tokens from usable supply. Some proposed consensus schemes use burns as evidence of commitment; this is not a full consensus algorithm."
      }
    ],
    "code": "",
    "file": "",
    "lang": "none"
  },
  {
    "id": "X9",
    "module": 6,
    "title": "Proof of Elapsed Time",
    "tool": "elapsed",
    "mode": "Random waiting model",
    "context": "Nodes receive waiting times and the first eligible node wins.",
    "concept": "Real PoET depends on a trusted execution environment or equivalent attestation. This model only demonstrates random waiting.",
    "steps": [
      "Draw waits",
      "Inspect minimum",
      "Repeat",
      "Compare"
    ],
    "challenge": "Change node count.",
    "quiz": [
      {
        "q": "What wins in the toy round?",
        "options": [
          "Shortest wait",
          "Largest address",
          "Longest wait"
        ],
        "answer": 0,
        "why": "Real PoET depends on a trusted execution environment or equivalent attestation. This model only demonstrates random waiting."
      }
    ],
    "viva": [
      {
        "q": "What wins in the toy round?",
        "a": "Shortest wait. Real PoET depends on a trusted execution environment or equivalent attestation. This model only demonstrates random waiting."
      }
    ],
    "code": "",
    "file": "",
    "lang": "none"
  },
  {
    "id": "X10",
    "module": 6,
    "title": "Mining Pool",
    "tool": "pool",
    "mode": "Reward arithmetic",
    "context": "Miners combine computational contributions.",
    "concept": "A simplified proportional distribution divides reward according to accepted shares. Real pools use various payout methods and fees.",
    "steps": [
      "Enter shares",
      "Set reward",
      "Calculate",
      "Compare"
    ],
    "challenge": "Set one miner share to zero.",
    "quiz": [
      {
        "q": "What determines proportional payout?",
        "options": [
          "Array index",
          "Share fraction",
          "Wallet spelling"
        ],
        "answer": 1,
        "why": "A simplified proportional distribution divides reward according to accepted shares. Real pools use various payout methods and fees."
      }
    ],
    "viva": [
      {
        "q": "What determines proportional payout?",
        "a": "Share fraction. A simplified proportional distribution divides reward according to accepted shares. Real pools use various payout methods and fees."
      }
    ],
    "code": "",
    "file": "",
    "lang": "none"
  },
  {
    "id": "X11",
    "module": 6,
    "title": "RAFT Consensus",
    "tool": "raft",
    "mode": "Simplified election and replication",
    "context": "A small cluster elects a leader and replicates a log.",
    "concept": "A majority is required in the teaching model. Real Raft has terms, election timeouts, log matching and safety rules not fully implemented here.",
    "steps": [
      "Choose online nodes",
      "Elect",
      "Propose value",
      "Commit if majority"
    ],
    "challenge": "Take three of five nodes offline.",
    "quiz": [
      {
        "q": "How many votes form a majority of five?",
        "options": [
          "2",
          "1",
          "3"
        ],
        "answer": 2,
        "why": "A majority is required in the teaching model. Real Raft has terms, election timeouts, log matching and safety rules not fully implemented here."
      }
    ],
    "viva": [
      {
        "q": "How many votes form a majority of five?",
        "a": "3. A majority is required in the teaching model. Real Raft has terms, election timeouts, log matching and safety rules not fully implemented here."
      }
    ],
    "code": "",
    "file": "",
    "lang": "none"
  },
  {
    "id": "X12",
    "module": 6,
    "title": "PAXOS",
    "tool": "paxos",
    "mode": "Single-decree quorum model",
    "context": "A proposer requests agreement from acceptors.",
    "concept": "Prepare promises use increasing ballot numbers; acceptors retain prior accepted values. This single-decree model adopts the highest accepted value from promises.",
    "steps": [
      "Set ballot",
      "Prepare quorum",
      "Accept",
      "Try lower ballot"
    ],
    "challenge": "Propose a higher ballot with a different value.",
    "quiz": [
      {
        "q": "What must a later proposer preserve?",
        "options": [
          "Highest accepted value from promises",
          "Its own value always",
          "Lowest node name"
        ],
        "answer": 0,
        "why": "Prepare promises use increasing ballot numbers; acceptors retain prior accepted values. This single-decree model adopts the highest accepted value from promises."
      }
    ],
    "viva": [
      {
        "q": "What must a later proposer preserve?",
        "a": "Highest accepted value from promises. Prepare promises use increasing ballot numbers; acceptors retain prior accepted values. This single-decree model adopts the highest accepted value from promises."
      }
    ],
    "code": "",
    "file": "",
    "lang": "none"
  },
  {
    "id": "X13",
    "module": 6,
    "title": "Byzantine Generals Problem",
    "tool": "byzantine",
    "mode": "Message scenario",
    "context": "Participants receive conflicting instructions from a faulty sender.",
    "concept": "Byzantine faults can include equivocation. This illustration shows conflicting reports; it does not solve Byzantine agreement.",
    "steps": [
      "Select faulty sender",
      "Compare messages",
      "Observe disagreement",
      "Reset"
    ],
    "challenge": "Compare honest and conflicting messages.",
    "quiz": [
      {
        "q": "What is equivocation?",
        "options": [
          "Waiting longer",
          "Sending inconsistent messages",
          "Hashing a block"
        ],
        "answer": 1,
        "why": "Byzantine faults can include equivocation. This illustration shows conflicting reports; it does not solve Byzantine agreement."
      }
    ],
    "viva": [
      {
        "q": "What is equivocation?",
        "a": "Sending inconsistent messages. Byzantine faults can include equivocation. This illustration shows conflicting reports; it does not solve Byzantine agreement."
      }
    ],
    "code": "",
    "file": "",
    "lang": "none"
  },
  {
    "id": "X14",
    "module": 6,
    "title": "PBFT",
    "tool": "pbft",
    "mode": "Quorum phase model",
    "context": "Replicas need agreement despite a bounded number of faulty nodes.",
    "concept": "With n=3f+1, a quorum of 2f+1 matching votes is used in the simplified phases. Real PBFT includes authenticated messages, views and recovery.",
    "steps": [
      "Set f",
      "Set matching votes",
      "Advance phases",
      "Inspect commit"
    ],
    "challenge": "Use f=1 and only two matching votes.",
    "quiz": [
      {
        "q": "For four replicas with f=1, quorum is?",
        "options": [
          "2",
          "4",
          "3"
        ],
        "answer": 2,
        "why": "With n=3f+1, a quorum of 2f+1 matching votes is used in the simplified phases. Real PBFT includes authenticated messages, views and recovery."
      }
    ],
    "viva": [
      {
        "q": "For four replicas with f=1, quorum is?",
        "a": "3. With n=3f+1, a quorum of 2f+1 matching votes is used in the simplified phases. Real PBFT includes authenticated messages, views and recovery."
      }
    ],
    "code": "",
    "file": "",
    "lang": "none"
  },
  {
    "id": "X15",
    "module": 6,
    "title": "Three-Phase Commit",
    "tool": "commit",
    "mode": "Protocol model",
    "context": "Several databases coordinate one transaction.",
    "concept": "The can-commit, pre-commit and do-commit phases illustrate coordinated decisions. Nonblocking properties require assumptions such as bounded delay and no partition.",
    "steps": [
      "Set votes",
      "Advance phase",
      "Observe precommit",
      "Commit or abort"
    ],
    "challenge": "Set one participant to no.",
    "quiz": [
      {
        "q": "What happens on a no vote in this model?",
        "options": [
          "Abort",
          "Always commit",
          "Mine a coin"
        ],
        "answer": 0,
        "why": "The can-commit, pre-commit and do-commit phases illustrate coordinated decisions. Nonblocking properties require assumptions such as bounded delay and no partition."
      }
    ],
    "viva": [
      {
        "q": "What happens on a no vote in this model?",
        "a": "Abort. The can-commit, pre-commit and do-commit phases illustrate coordinated decisions. Nonblocking properties require assumptions such as bounded delay and no partition."
      }
    ],
    "code": "",
    "file": "",
    "lang": "none"
  },
  {
    "id": "X16",
    "module": 6,
    "title": "Supply Chain",
    "tool": "supply",
    "mode": "Hash-linked trace",
    "context": "A product moves from factory to warehouse to shop.",
    "concept": "A hash-linked log helps detect changed records, but does not prove physical events are true. Permission and data quality remain important.",
    "steps": [
      "Enter product",
      "Record stage",
      "Inspect chain",
      "Verify"
    ],
    "challenge": "Add a delivery event.",
    "quiz": [
      {
        "q": "Does a ledger guarantee physical truth?",
        "options": [
          "Only if long",
          "No",
          "Yes"
        ],
        "answer": 1,
        "why": "A hash-linked log helps detect changed records, but does not prove physical events are true. Permission and data quality remain important."
      }
    ],
    "viva": [
      {
        "q": "Does a ledger guarantee physical truth?",
        "a": "No. A hash-linked log helps detect changed records, but does not prove physical events are true. Permission and data quality remain important."
      }
    ],
    "code": "const chain = Lab.newChain();\nLab.add(chain, \"P101: factory\");\nLab.add(chain, \"P101: warehouse\");\nconsole.log(chain);",
    "file": "experiment-X16.mjs",
    "lang": "javascript"
  },
  {
    "id": "X17",
    "module": 6,
    "title": "Crowdfunding",
    "tool": "fund",
    "mode": "Funding model",
    "context": "Supporters contribute to a fictional campaign.",
    "concept": "A contract can enforce a funding target and deadline. This model collects pledges, then either releases the total or refunds all contributors at simulated closure.",
    "steps": [
      "Set target",
      "Contribute",
      "Close",
      "Inspect result"
    ],
    "challenge": "Close below target and observe refunds.",
    "quiz": [
      {
        "q": "What happens below target here?",
        "options": [
          "Release anyway",
          "Create new coins",
          "Refund"
        ],
        "answer": 2,
        "why": "A contract can enforce a funding target and deadline. This model collects pledges, then either releases the total or refunds all contributors at simulated closure."
      }
    ],
    "viva": [
      {
        "q": "What happens below target here?",
        "a": "Refund. A contract can enforce a funding target and deadline. This model collects pledges, then either releases the total or refunds all contributors at simulated closure."
      }
    ],
    "code": "",
    "file": "",
    "lang": "none"
  },
  {
    "id": "X18",
    "module": 6,
    "title": "KYC Verification",
    "tool": "kyc",
    "mode": "Permission model",
    "context": "A verifier records a fictional verification status.",
    "concept": "Access control restricts who can set and read status. Real KYC must protect personal information and comply with applicable rules. Only fictional aliases are used.",
    "steps": [
      "Choose role",
      "Set verification",
      "Read",
      "Try unauthorized access"
    ],
    "challenge": "Try writing as an applicant.",
    "quiz": [
      {
        "q": "Who may update status here?",
        "options": [
          "Verifier",
          "Any visitor",
          "Miner only"
        ],
        "answer": 0,
        "why": "Access control restricts who can set and read status. Real KYC must protect personal information and comply with applicable rules. Only fictional aliases are used."
      }
    ],
    "viva": [
      {
        "q": "Who may update status here?",
        "a": "Verifier. Access control restricts who can set and read status. Real KYC must protect personal information and comply with applicable rules. Only fictional aliases are used."
      }
    ],
    "code": "",
    "file": "",
    "lang": "none"
  },
  {
    "id": "X19",
    "module": 6,
    "title": "Trade Finance",
    "tool": "trade",
    "mode": "Approval workflow",
    "context": "An importer, bank and exporter approve a fictional trade.",
    "concept": "The ledger records approvals and release only after all required roles approve. This is a workflow model, not a legal or banking platform.",
    "steps": [
      "Approve as importer",
      "Approve as bank",
      "Approve as exporter",
      "Release"
    ],
    "challenge": "Attempt release before all approvals.",
    "quiz": [
      {
        "q": "When is release allowed?",
        "options": [
          "At any time",
          "After all required approvals",
          "After one approval"
        ],
        "answer": 1,
        "why": "The ledger records approvals and release only after all required roles approve. This is a workflow model, not a legal or banking platform."
      }
    ],
    "viva": [
      {
        "q": "When is release allowed?",
        "a": "After all required approvals. The ledger records approvals and release only after all required roles approve. This is a workflow model, not a legal or banking platform."
      }
    ],
    "code": "",
    "file": "",
    "lang": "none"
  },
  {
    "id": "X20",
    "module": 6,
    "title": "Ethereum Gas Calculator",
    "tool": "gas",
    "mode": "Exact integer arithmetic",
    "context": "A student estimates an example transaction fee.",
    "concept": "Fee equals gas used times effective gas price. One gwei is 10^9 wei and one ether is 10^18 wei. Actual fees vary; this is an arithmetic tool, not a price quote.",
    "steps": [
      "Enter gas used",
      "Enter gwei",
      "Calculate",
      "Compare"
    ],
    "challenge": "Calculate 21000 gas at 20 gwei.",
    "quiz": [
      {
        "q": "One gwei equals how many wei?",
        "options": [
          "1000",
          "1000000000000000000",
          "1000000000"
        ],
        "answer": 2,
        "why": "Fee equals gas used times effective gas price. One gwei is 10^9 wei and one ether is 10^18 wei. Actual fees vary; this is an arithmetic tool, not a price quote."
      }
    ],
    "viva": [
      {
        "q": "One gwei equals how many wei?",
        "a": "1000000000. Fee equals gas used times effective gas price. One gwei is 10^9 wei and one ether is 10^18 wei. Actual fees vary; this is an arithmetic tool, not a price quote."
      }
    ],
    "code": "console.log(\"Fee in wei:\", Lab.gas(\"21000\", \"20\"));",
    "file": "experiment-X20.mjs",
    "lang": "javascript"
  }
];

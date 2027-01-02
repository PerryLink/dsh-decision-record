# dsh-decision-record

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | **हिन्दी** | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

**DeepSeek Harness (DSH 0.3/0.4.x)** के लिए निर्धारणात्मक आर्किटेक्चर निर्णय रिकॉर्ड (ADR) निष्कर्षक प्लगइन। शून्य LLM कॉल और शून्य रनटाइम निर्भरता के साथ, यह लाइव सत्र या निर्यातित JSONL/टेक्स्ट से निर्णय, संदर्भ, विकल्प, परिणाम और मूल संदेश साक्ष्य निकालकर `nygard` या `madr` प्रारूप में ड्राफ़्ट तैयार करता है।

## इंस्टॉलेशन

```bash
dsh plugin --profile <profile> add dsh-decision-record
```

- **संगतता**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` (`0.4.1-alpha.1` डिफ़ॉल्ट PTC मोड संगत), Node.js `^24.22.3 || >=26.13.1`।
- **इकोसिस्टम संयोजन**: इंजीनियरों के संपादन हेतु ADR ड्राफ़्ट तैयार करता है; संरचना जांच के लिए `dsh-adr-check` के साथ उपयोग करें।

## टूल्स और CLI

यह प्लगइन 1 रनटाइम टूल और 1 CLI प्रदान करता है (कोई अलग Web UI नहीं):

| घटक | एंट्रीपॉइंट | उद्देश्य |
| --- | --- | --- |
| रनटाइम टूल | `decision_record` | सक्रिय सत्र से सीधे ADR ड्राफ़्ट निकालता है (`format`, `maxDecisions`, `template`)। |
| CLI सत्र मोड | `dsh-decision-record session <file.jsonl>` | निर्यातित JSONL सत्र पार्स कर ADR ड्राफ़्ट बनाता है। |
| CLI टेक्स्ट मोड | `dsh-decision-record text <notes.md> --json` | नोट्स टेक्स्ट से निर्णय निकालकर JSON या Markdown आउटपुट देता है। |

## सामान्य उपयोग

1. **सत्र से ADR निकालना**: `"template": "madr"` के साथ `decision_record` चलाकर मूल साक्ष्य सहित MADR ड्राफ़्ट बनाएं।
2. **ऑफ़लाइन CLI स्कैन**: निर्यातित लॉग पर `dsh-decision-record session session.jsonl --title "Adopt Cordis microkernel"` चलाएं।
3. **मानव समीक्षा**: उद्धृत मूल संदेशों से मिलान कर टीम के ADR संग्रह में जोड़ें।

## कॉन्फ़िगरेशन

`cordis.patch.yml` से माउंट होता है और किसी अतिरिक्त कॉन्फ़िगरेशन कुंजी की आवश्यकता नहीं है। विवरण [docs/configuration.md](docs/configuration.md) में देखें।

## सुरक्षा और गोपनीयता

- **शून्य नेटवर्क व शून्य LLM कॉल**: `decision_record` केवल मेमोरी में मौजूद सत्र संदेश पढ़ता है और कोई बाहरी अनुरोध नहीं भेजता।
- **स्पष्ट CLI लेखन सीमा**: CLI केवल `--out` स्पष्ट रूप से देने पर ही डिस्क पर फ़ाइल लिखता है।

## दस्तावेज़ और लाइसेंस

- चीनी मार्केट विवरण: [docs/MARKET-zh.md](docs/MARKET-zh.md) · अंग्रेज़ी मार्केट विवरण: [docs/MARKET-en.md](docs/MARKET-en.md)
- कॉन्फ़िगरेशन: [docs/configuration.md](docs/configuration.md) · संगतता: [docs/compatibility.md](docs/compatibility.md)
- स्क्रीनशॉट योजना: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- लाइसेंस: Apache-2.0 (विवरण के लिए [LICENSE](LICENSE) देखें)

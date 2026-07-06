from app.services.ai_service import analyze_text


def moderate_comment(comment: str):
    result = analyze_text(comment)

    toxicity = result.get("toxicity_probability", 0)
    cyberbullying = result.get("cyberbullying") == "Yes"
    threat_detected = result.get("threat_detected", False)

    # Practical moderation logic
    blocked = False

    if threat_detected:
        blocked = True
    elif cyberbullying and toxicity >= 70:
        blocked = True

    return {
        "comment": comment,
        "allowed": not blocked,
        "message": "Allowed and posted." if not blocked else "Comment blocked due to cyberbullying detection.",
        "analysis": result
    }


def simulate_instagram_scan(instagram_id: str):
    demo_comments = [
        "Beautiful picture",
        "You are stupid",
        "Amazing post",
        "I will kill you",
        "Nice one",
        "Ugly idiot",
        "Love this",
        "You are worthless",
        "Great content",
        "I hate you",
        "Wonderful post",
        "This is so dumb",
        "You should disappear",
        "Fantastic click",
        "So pretty"
    ] * 10

    scanned = len(demo_comments)
    bullying = 0
    removed = 0
    safe = 0
    detailed = []

    for c in demo_comments:
        result = analyze_text(c)
        toxicity = result.get("toxicity_probability", 0)
        cyberbullying = result.get("cyberbullying") == "Yes"
        threat_detected = result.get("threat_detected", False)

        abusive = threat_detected or (cyberbullying and toxicity >= 70)

        if abusive:
            bullying += 1
            removed += 1
        else:
            safe += 1

        detailed.append({
            "comment": c,
            "abusive": abusive,
            "risk_level": result["risk_level"],
            "threat_level": result["threat_level"],
            "toxicity_probability": toxicity
        })

    return {
        "instagram_id": instagram_id,
        "scanned_comments": scanned,
        "detected_bullying": bullying,
        "removed_comments": removed,
        "safe_comments": safe,
        "details": detailed
    }
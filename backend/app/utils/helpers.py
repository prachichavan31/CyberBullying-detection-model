def convert_mongo_doc(doc):
    doc["_id"] = str(doc["_id"])
    return doc

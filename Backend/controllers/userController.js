    import documentModel from "../model/documentModel.js";
    import versionModel from "../model/versionModel.js";

    export const getUserDashboard = async (req, res) => {
    // console.log(req);

    const userId = req.user?.id;

    try {
        const documents = await documentModel.find({ owner: userId });
        const versionCount = await versionModel.countDocuments({ author: userId });

        res.json({
        projects: documents,
        stats: {
            totalProjects: documents.length,
            totalVersions: versionCount,
        },
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
    };
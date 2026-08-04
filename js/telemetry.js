/**
 * Live Telemetry & GitHub/LeetCode Real-time Metrics
 * Customized for Aditya Raj Srivastava Portfolio
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Static Initial Telemetry Backup Data
    const telemetryData = {
        github: {
            username: "adityar2216v",
            repos: 21,
            followers: 8,
            following: 3,
            stars: 2
        },
        leetcode: {
            username: "adityar2226v",
            totalSolved: 223,
            easy: 62,
            medium: 124,
            hard: 37,
            ranking: "724,156 (Top 25%)"
        },
        codolio: {
            username: "adityar2226v",
            totalSolved: "242+",
            contestRating: 1580,
            percentile: "Top 12% Percentile"
        }
    };

    // Hydrate UI elements
    function hydrateMetrics() {
        const ghRepos = document.getElementById('gh-repos');
        const ghStars = document.getElementById('gh-stars');
        const ghFollowers = document.getElementById('gh-followers');
        const ghFollowing = document.getElementById('gh-following');

        if (ghRepos) ghRepos.textContent = telemetryData.github.repos;
        if (ghStars) ghStars.textContent = telemetryData.github.stars + '+';
        if (ghFollowers) ghFollowers.textContent = telemetryData.github.followers;
        if (ghFollowing) ghFollowing.textContent = telemetryData.github.following;

        const lcTotal = document.getElementById('lc-total');
        const lcEasy = document.getElementById('lc-easy');
        const lcMedium = document.getElementById('lc-medium');
        const lcHard = document.getElementById('lc-hard');
        const lcRank = document.getElementById('lc-rank');

        if (lcTotal) lcTotal.textContent = telemetryData.leetcode.totalSolved;
        if (lcEasy) lcEasy.textContent = telemetryData.leetcode.easy;
        if (lcMedium) lcMedium.textContent = telemetryData.leetcode.medium;
        if (lcHard) lcHard.textContent = telemetryData.leetcode.hard;
        if (lcRank) lcRank.textContent = telemetryData.leetcode.ranking;

        const cdTotal = document.getElementById('cd-total');
        const cdRating = document.getElementById('cd-rating');
        const cdRank = document.getElementById('cd-rank');

        if (cdTotal) cdTotal.textContent = telemetryData.codolio.totalSolved;
        if (cdRating) cdRating.textContent = telemetryData.codolio.contestRating;
        if (cdRank) cdRank.textContent = telemetryData.codolio.percentile;
    }

    // 2. Fetch Live GitHub API Updates (Fallback gracefully if rate-limited)
    async function fetchLiveGitHubData() {
        try {
            const res = await fetch('https://api.github.com/users/adityar2216v');
            if (res.ok) {
                const data = await res.json();
                if (data.public_repos) {
                    const ghRepos = document.getElementById('gh-repos');
                    if (ghRepos) ghRepos.textContent = data.public_repos;
                }
                if (data.followers !== undefined) {
                    const ghFollowers = document.getElementById('gh-followers');
                    if (ghFollowers) ghFollowers.textContent = data.followers;
                }
            }
        } catch (e) {
            console.log('GitHub API offline or rate limited. Using cached metrics.');
        }
    }

    hydrateMetrics();
    fetchLiveGitHubData();
});

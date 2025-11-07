var searchHistoryModule = angular.module('searchHistory', []);

searchHistoryModule.factory('$searchHistory', function() {
    var HISTORY_KEY = 'dubbokeeper_search_history';
    var MAX_HISTORY = 3;

    // 获取搜索历史
    function getHistory() {
        var history = localStorage.getItem(HISTORY_KEY);
        return history ? JSON.parse(history) : [];
    }

    // 保存搜索历史
    function saveHistory(history) {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    }

    // 添加搜索记录
    this.add = function(pageKey, searchData) {
        var history = getHistory();
        
        // 移除旧的相同页面的记录
        history = history.filter(function(item) {
            return item.pageKey !== pageKey;
        });
        
        // 添加新记录到开头
        var newRecord = {
            pageKey: pageKey,
            searchData: searchData,
            timestamp: new Date().getTime()
        };
        
        history.unshift(newRecord);
        
        // 限制历史记录数量
        if (history.length > MAX_HISTORY) {
            history = history.slice(0, MAX_HISTORY);
        }
        
        saveHistory(history);
        return history;
    };

    // 获取特定页面的搜索历史
    this.get = function(pageKey) {
        var history = getHistory();
        for (var i = 0; i < history.length; i++) {
            if (history[i].pageKey === pageKey) {
                return history[i].searchData;
            }
        }
        return null;
    };

    // 清除特定页面的搜索历史
    this.clear = function(pageKey) {
        var history = getHistory();
        history = history.filter(function(item) {
            return item.pageKey !== pageKey;
        });
        saveHistory(history);
        return history;
    };

    // 清除所有搜索历史
    this.clearAll = function() {
        localStorage.removeItem(HISTORY_KEY);
        return [];
    };

    // 获取所有搜索历史
    this.getAll = function() {
        return getHistory();
    };

    return this;
});